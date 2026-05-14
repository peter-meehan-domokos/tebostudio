const baseAuditData = [
  {
    id: "card-001",
    title: "Overloaded multi-series line chart in operational reporting views",
    description:
      "The chart presents too many variables at once, making it difficult to interpret trends or compare series effectively.",
    severity: 5,
    categories: ["hierarchy", "data clarity", "visual overload"],
    archived: false,
    solutions: [
      {
        id: "s1",
        type: "quick",
        effort: 2,
        summary: "Reduce visible series and highlight top 2–3 key trends",
        detail:
          "Hide secondary series by default and emphasise primary trend lines using stronger contrast and labels.",
        status: "todo",
      },
      {
        id: "s2",
        type: "structural",
        effort: 4,
        summary: "Redesign into small multiples instead of one combined chart",
        detail:
          "Split each variable into its own aligned mini-chart to allow comparison without visual clutter. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.",
        status: "todo",
      },
    ],
  },
  {
    id: "card-002",
    title: "Poor use of colour encoding across dashboard states",
    description:
      "Colour is used inconsistently across categories, leading to misinterpretation and weak visual grouping.",
    severity: 4,
    categories: ["colour theory", "interpretation", "consistency"],
    archived: false,
    solutions: [
      {
        id: "s1",
        type: "quick",
        effort: 1,
        summary: "Standardise category colour palette",
        detail:
          "Assign fixed colours to categories and ensure consistent usage across all views and legends.",
        status: "done",
      },
      {
        id: "s2",
        type: "structural",
        effort: 3,
        summary: "Introduce semantic colour system with accessibility rules",
        detail:
          "Redesign palette based on meaning + accessibility (colourblind-safe, contrast ratios, hierarchy encoding).",
        status: "inProgress",
      },
    ],
  },
  {
    id: "card-003",
    title: "Missing data context for users in key workflows",
    description:
      "Users are shown raw values without explanation of what they represent or how they should be interpreted.",
    severity: 5,
    categories: ["interpretation", "context", "user understanding"],
    archived: false,
    solutions: [
      {
        id: "s1",
        type: "quick",
        effort: 2,
        summary: "Add inline annotations and tooltips",
        detail:
          "Introduce hover tooltips and short inline notes explaining key metrics and definitions.",
        status: "todo",
      },
      {
        id: "s2",
        type: "structural",
        effort: 5,
        summary: "Redesign as narrative-driven dashboard",
        detail:
          "Restructure interface to guide users through a sequence of insights rather than raw data exposure.",
        status: "todo",
      },
    ],
  },
  {
    id: "card-004",
    title: "Inefficient visual hierarchy for high priority insights",
    description:
      "Important insights are not visually prioritised, causing users to miss key patterns in the data.",
    severity: 3,
    categories: ["hierarchy", "attention design"],
    archived: true,
    solutions: [
      {
        id: "s1",
        type: "quick",
        effort: 1,
        summary: "Increase contrast for key metrics",
        detail:
          "Use font weight, size, and spacing to emphasise key figures and de-emphasise secondary data.",
        status: "done",
      },
      {
        id: "s2",
        type: "structural",
        effort: 3,
        summary: "Rebuild layout using visual priority zones",
        detail:
          "Design layout with explicit hierarchy zones (primary, secondary, tertiary information areas).",
        status: "done",
      },
    ],
  },
  {
    id: "card-005",
    title: "Unclear grouping of related data points in layouts",
    description:
      "Related entities are scattered across the visualisation, making relationships difficult to interpret.",
    severity: 4,
    categories: ["relationships", "structure", "grouping"],
    archived: false,
    solutions: [
      {
        id: "s1",
        type: "quick",
        effort: 2,
        summary: "Introduce visual grouping via borders or shading",
        detail:
          "Group related items using subtle background shading or container borders.",
        status: "inProgress",
      },
      {
        id: "s2",
        type: "structural",
        effort: 4,
        summary: "Rebuild layout using relationship-based clustering",
        detail:
          "Use clustering logic (e.g. force layout or hierarchical grouping) to spatially encode relationships.",
        status: "todo",
      },
    ],
  },
];

const loremAuditItems = Array.from({ length: 15 }, (_, index) => {
  const cardNumber = index + 6;
  const severity = [2, 3, 4, 5][index % 4];
  const effort = [1, 2, 3, 4, 5][index % 5];
  const isArchived = cardNumber % 3 === 0;

  return {
    id: `card-${String(cardNumber).padStart(3, "0")}`,
    title: `Lorem ipsum dolor sit amet ${cardNumber} for better team decisions`,
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    severity,
    categories: ["lorem ipsum", "dolor sit amet", "consectetur"],
    archived: isArchived,
    solutions: [
      {
        id: "s1",
        type: "quick",
        effort,
        summary: "Lorem ipsum dolor sit amet",
        detail: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
        status: index % 2 === 0 ? "todo" : "done",
      },
      {
        id: "s2",
        type: "structural",
        effort: Math.min(5, effort + 1),
        summary: "Lorem ipsum dolor sit amet consectetur",
        detail:
          "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.",
        status: index % 3 === 0 ? "inProgress" : "todo",
      },
    ],
  };
});

export const auditData = [...baseAuditData, ...loremAuditItems];