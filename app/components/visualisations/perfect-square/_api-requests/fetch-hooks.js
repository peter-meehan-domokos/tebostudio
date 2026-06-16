'use client'
import { useState, useEffect } from "react";
import { getStaticPerfectSquareGraphqlData } from "./static-data";

// Temporary while the Heroku GraphQL server is disabled. Set to false to re-enable server-backed data.
const USE_STATIC_PERFECT_SQUARE_DATA = true;

const URL = process.env.NODE_ENV === "development" ?
  "http://localhost:8080/graphql" :
  "https://data-server-e2504705c003.herokuapp.com/graphql";

export const useFetch = (query) => {
  const [data, setData] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const stringifiedQuery = JSON.stringify({ query });

  useEffect(() => {
    //check if fetched previously
    if(data[stringifiedQuery]) { return; }
    if(loading){ return; }

    const fetchData = async () => {
      setLoading(true);
      try {
        if (USE_STATIC_PERFECT_SQUARE_DATA) {
          const staticData = getStaticPerfectSquareGraphqlData(query);
          setData(prevState => ({ ...prevState, [stringifiedQuery]: staticData }));
          setError(null);
          setLoading(false);
          return;
        }

        const response = await fetch(URL, { 
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: stringifiedQuery
        });
        if (!response.ok) throw new Error(response.statusText);
        const json = await response.json();
        setLoading(false);
        //store with key=stringifiedQuery
        setData(prevState => ({ ...prevState, [stringifiedQuery]: json.data }));
        setError(null);
      } catch (error) {
        setError(`${error} Could not Fetch Data `);
        setLoading(false);
      }
    };
    fetchData();
  }, [stringifiedQuery, data, loading]);

  return { data:data[stringifiedQuery] || null, loading, error };
};
