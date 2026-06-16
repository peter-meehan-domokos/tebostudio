import { examples } from "../../../../../server/data/examples.js";
import {
  createMockDataForVisuals,
  getRehabDataForVisuals,
} from "../../../../../server/data/mockData.js";

const EXAMPLE_DATA_LOADERS = {
  rehab: () => getRehabDataForVisuals(24),
  generic_data_500: () => createMockDataForVisuals(500),
};

export function getStaticPerfectSquareGraphqlData(query) {
  if (query.includes("getExamples")) {
    return { examples };
  }

  const exampleKey = query.match(/exampleData\s*\(\s*key:\s*"([^"]+)"/)?.[1];
  const loadExampleData = EXAMPLE_DATA_LOADERS[exampleKey];

  if (!loadExampleData) {
    throw new Error(`No static Perfect Square data found for "${exampleKey}"`);
  }

  return {
    exampleData: {
      data: JSON.stringify(loadExampleData()),
    },
  };
}
