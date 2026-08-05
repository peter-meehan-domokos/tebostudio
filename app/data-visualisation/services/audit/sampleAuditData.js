const buildSolutions = (efforts, title, description) =>
  efforts.map((effort, index) => ({
    id: `s${index + 1}`,
    type: index === 0 ? "quick" : "structural",
    effort,
    summary: title,
    detail: description,
    status: "todo",
  }));

export const auditData = [
  {
    id: "card-001",
    title: "Overloaded multi-series line chart in operational reporting views",
    description:
      "The chart presents too many variables at once, making it difficult to interpret trends or compare series effectively.",
    severity: 5,
    categories: ["hierarchy", "data clarity", "visual overload"],
    archived: false,
    solutions: buildSolutions(
      [2, 4],
      "Overloaded multi-series line chart in operational reporting views",
      "The chart presents too many variables at once, making it difficult to interpret trends or compare series effectively.",
    ),
  },
  {
    id: "card-002",
    title: "Missing data context for users in key workflows",
    description:
      "Users are shown raw values without explanation of what they represent or how they should be interpreted.",
    severity: 5,
    categories: ["interpretation", "context", "user understanding"],
    archived: false,
    solutions: buildSolutions(
      [2, 5],
      "Missing data context for users in key workflows",
      "Users are shown raw values without explanation of what they represent or how they should be interpreted.",
    ),
  },
  {
    id: "card-003",
    title: "Inconsistent definitions across reports and dashboard views",
    description:
      "The same measures are labelled or calculated differently across views, making it difficult for teams to compare results or trust that they are discussing the same thing.",
    severity: 5,
    categories: ["metric definitions", "consistency", "data trust"],
    archived: true,
    solutions: buildSolutions(
      [4, 5],
      "Inconsistent definitions across reports and dashboard views",
      "The same measures are labelled or calculated differently across views, making it difficult for teams to compare results or trust that they are discussing the same thing.",
    ),
  },
  {
    id: "card-004",
    title: "Key comparisons require too much manual interpretation",
    description:
      "Users must mentally calculate differences between periods, categories, or benchmarks because the visualisation does not make the most important comparisons explicit.",
    severity: 5,
    categories: ["comparison", "decision support", "cognitive load"],
    archived: false,
    solutions: buildSolutions(
      [3, 4],
      "Key comparisons require too much manual interpretation",
      "Users must mentally calculate differences between periods, categories, or benchmarks because the visualisation does not make the most important comparisons explicit.",
    ),
  },
  {
    id: "card-005",
    title: "Charts do not clearly communicate the intended takeaway",
    description:
      "Several charts display the available data without establishing a clear question, priority, or message, leaving users unsure what they should notice or act on.",
    severity: 5,
    categories: ["narrative", "chart purpose", "interpretation"],
    archived: false,
    solutions: buildSolutions(
      [2, 3],
      "Charts do not clearly communicate the intended takeaway",
      "Several charts display the available data without establishing a clear question, priority, or message, leaving users unsure what they should notice or act on.",
    ),
  },
  {
    id: "card-006",
    title: "Poor use of colour encoding across dashboard states",
    description:
      "Colour is used inconsistently across categories, leading to misinterpretation and weak visual grouping.",
    severity: 4,
    categories: ["colour theory", "interpretation", "consistency"],
    archived: false,
    solutions: buildSolutions(
      [1, 3],
      "Poor use of colour encoding across dashboard states",
      "Colour is used inconsistently across categories, leading to misinterpretation and weak visual grouping.",
    ),
  },
  {
    id: "card-007",
    title: "Unclear grouping of related data points in layouts",
    description:
      "Related entities are scattered across the visualisation, making relationships difficult to interpret.",
    severity: 4,
    categories: ["relationships", "structure", "grouping"],
    archived: false,
    solutions: buildSolutions(
      [2, 4],
      "Unclear grouping of related data points in layouts",
      "Related entities are scattered across the visualisation, making relationships difficult to interpret.",
    ),
  },
  {
    id: "card-008",
    title: "Default chart types obscure important distribution patterns",
    description:
      "Aggregated bars and averages conceal variation, outliers, and clustering that may materially affect how users understand performance.",
    severity: 4,
    categories: ["chart selection", "distribution", "hidden variation"],
    archived: false,
    solutions: buildSolutions(
      [3, 4],
      "Default chart types obscure important distribution patterns",
      "Aggregated bars and averages conceal variation, outliers, and clustering that may materially affect how users understand performance.",
    ),
  },
  {
    id: "card-009",
    title: "Filters do not make the active analytical context clear",
    description:
      "Users can change filters without a persistent summary of the current selection, increasing the risk of reading or sharing results without understanding their scope.",
    severity: 4,
    categories: ["filtering", "context", "interaction design"],
    archived: true,
    solutions: buildSolutions(
      [2, 3],
      "Filters do not make the active analytical context clear",
      "Users can change filters without a persistent summary of the current selection, increasing the risk of reading or sharing results without understanding their scope.",
    ),
  },
  {
    id: "card-010",
    title: "Legends create unnecessary back-and-forth reading",
    description:
      "Users must repeatedly move between the legend and the chart to identify series. Direct labels would make comparisons faster and reduce interpretation errors.",
    severity: 4,
    categories: ["labelling", "readability", "cognitive load"],
    archived: false,
    solutions: buildSolutions(
      [1, 2],
      "Legends create unnecessary back-and-forth reading",
      "Users must repeatedly move between the legend and the chart to identify series. Direct labels would make comparisons faster and reduce interpretation errors.",
    ),
  },
  {
    id: "card-011",
    title: "Dashboard structure does not reflect users’ decision sequence",
    description:
      "The dashboard is organised around available data and internal categories rather than the questions users ask, creating a fragmented path from observation to decision.",
    severity: 4,
    categories: ["information architecture", "workflow", "decision support"],
    archived: false,
    solutions: buildSolutions(
      [5, 5],
      "Dashboard structure does not reflect users’ decision sequence",
      "The dashboard is organised around available data and internal categories rather than the questions users ask, creating a fragmented path from observation to decision.",
    ),
  },
  {
    id: "card-012",
    title: "Inefficient visual hierarchy for high-priority insights",
    description:
      "Important insights are not visually prioritised, causing users to miss key patterns in the data.",
    severity: 3,
    categories: ["hierarchy", "attention design"],
    archived: true,
    solutions: buildSolutions(
      [1, 3],
      "Inefficient visual hierarchy for high-priority insights",
      "Important insights are not visually prioritised, causing users to miss key patterns in the data.",
    ),
  },
  {
    id: "card-013",
    title: "Axis scales make similar charts difficult to compare",
    description:
      "Related charts use different axis ranges without making the change obvious, which can exaggerate or minimise differences and lead to misleading comparisons.",
    severity: 3,
    categories: ["axis design", "comparison", "visual integrity"],
    archived: false,
    solutions: buildSolutions(
      [2, 3],
      "Axis scales make similar charts difficult to compare",
      "Related charts use different axis ranges without making the change obvious, which can exaggerate or minimise differences and lead to misleading comparisons.",
    ),
  },
  {
    id: "card-014",
    title: "Number formatting adds avoidable visual noise",
    description:
      "Long decimals, inconsistent units, and unnecessary precision make values harder to scan. Formatting should reflect the accuracy users actually need.",
    severity: 3,
    categories: ["number formatting", "readability", "precision"],
    archived: false,
    solutions: buildSolutions(
      [1, 2],
      "Number formatting adds avoidable visual noise",
      "Long decimals, inconsistent units, and unnecessary precision make values harder to scan. Formatting should reflect the accuracy users actually need.",
    ),
  },
  {
    id: "card-015",
    title: "Interaction patterns are inconsistent between visualisations",
    description:
      "Filtering, hovering, selection, and drill-down behave differently across charts, forcing users to relearn the interface and reducing confidence in what each action will do.",
    severity: 3,
    categories: ["interaction consistency", "usability", "design system"],
    archived: true,
    solutions: buildSolutions(
      [5, 5],
      "Interaction patterns are inconsistent between visualisations",
      "Filtering, hovering, selection, and drill-down behave differently across charts, forcing users to relearn the interface and reducing confidence in what each action will do.",
    ),
  },
  {
    id: "card-016",
    title: "Tooltips repeat values without adding useful context",
    description:
      "Tooltips restate the plotted value but do not explain change, comparison, uncertainty, or why the point matters, limiting their value as an interpretation layer.",
    severity: 3,
    categories: ["tooltips", "contextual detail", "interpretation"],
    archived: false,
    solutions: buildSolutions(
      [4, 5],
      "Tooltips repeat values without adding useful context",
      "Tooltips restate the plotted value but do not explain change, comparison, uncertainty, or why the point matters, limiting their value as an interpretation layer.",
    ),
  },
  {
    id: "card-017",
    title: "Decorative chart elements compete with the data",
    description:
      "Heavy gridlines, borders, shadows, and background treatments attract attention without improving understanding. Reducing these elements would make the data more prominent.",
    severity: 2,
    categories: ["visual noise", "decluttering", "data emphasis"],
    archived: true,
    solutions: buildSolutions(
      [1, 2],
      "Decorative chart elements compete with the data",
      "Heavy gridlines, borders, shadows, and background treatments attract attention without improving understanding. Reducing these elements would make the data more prominent.",
    ),
  },
  {
    id: "card-018",
    title: "Mobile layouts reduce chart legibility",
    description:
      "Charts are scaled down rather than redesigned for smaller screens, producing cramped labels, small interaction targets, and difficult comparisons.",
    severity: 2,
    categories: ["responsive design", "accessibility", "mobile usability"],
    archived: false,
    solutions: buildSolutions(
      [5, 5],
      "Mobile layouts reduce chart legibility",
      "Charts are scaled down rather than redesigned for smaller screens, producing cramped labels, small interaction targets, and difficult comparisons.",
    ),
  },
  {
    id: "card-019",
    title: "Exported charts lose essential explanatory context",
    description:
      "When charts are exported or copied into reports, they lose active filters, source notes, date ranges, and definitions needed to interpret them correctly.",
    severity: 2,
    categories: ["export", "provenance", "context"],
    archived: false,
    solutions: buildSolutions(
      [4, 5],
      "Exported charts lose essential explanatory context",
      "When charts are exported or copied into reports, they lose active filters, source notes, date ranges, and definitions needed to interpret them correctly.",
    ),
  },
  {
    id: "card-020",
    title: "Loading and empty states do not distinguish between causes",
    description:
      "No-data, loading, error, and zero-value states appear too similar, leaving users unsure whether a chart is still processing, genuinely empty, or unavailable.",
    severity: 2,
    categories: ["system feedback", "empty states", "error prevention"],
    archived: true,
    solutions: buildSolutions(
      [3, 4],
      "Loading and empty states do not distinguish between causes",
      "No-data, loading, error, and zero-value states appear too similar, leaving users unsure whether a chart is still processing, genuinely empty, or unavailable.",
    ),
  },
];
