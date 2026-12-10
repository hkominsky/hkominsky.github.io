export default { 
  title: "Bullseye",
  description:
    "A research platform that maps how financial news spreads and tests it against market moves.",
  heroImage: {
    src: "/projects/pages/bullseye/images/bullseye.png",
    alt: "Bullseye Screenshot"
  },
  info: [
    {
      type: "link",
      label: "GitHub",
      url: "https://github.com/hkominsky/bullseye"
    },
  ],
  overview: [
    "Bullseye studies how financial news spreads by ingesting articles, forum posts, and SEC filings for a set of stocks and grouping them into narratives with text embeddings",
    "A candidate diffusion graph is reconstructed for each narrative, measuring how coverage moved across more than 3,000 sources and 56,000 items",
    "Diffusion measures are aligned with daily market data without look-ahead and tested against a baseline using event studies, nested regressions, and walk-forward prediction",
    "On the current five stock sample, diffusion features showed no reliable improvement over the baseline, reported with sample sizes, intervals, and multiple-testing corrections",
    "A FastAPI backend and React frontend provide JWT authentication with OAuth support, dark/light mode, and an interactive dashboard, with all data persisted in a PostgreSQL database",
    "Full-stack test coverage is provided through Vitest and Pytest"
  ],
  techStack: [
    "Python",
    "FastAPI",
    "PostgreSQL",
    "SQLAlchemy",
    "scikit-learn",
    "statsmodels",
    "React",
    "TypeScript",
    "Plotly",
    "Cytoscape.js",
    "Docker",
  ],
  timeline: [
    { date: "July 2025", description: "Integrated GDELT, Hacker News, EDGAR, and yFinance ingestion with a PostgreSQL research schema" },
    { date: "Aug 2025", description: "Added text embeddings, event classification, sentiment, and narrative clustering" },
    { date: "Aug 2025", description: "Built diffusion graph inference with cascade metrics and source influence statistics" },
    { date: "Aug 2025", description: "Added market alignment, event studies, nested regressions, and walk-forward prediction" },
    { date: "Sep 2025", description: "Built FastAPI backend with JWT and OAuth integration" },
    { date: "Sep 2025", description: "Developed React dashboard with narrative, diffusion network, market response, and research lab pages" },
    { date: "Oct 2025", description: "Added dark/light mode and password reset functionality" },
    { date: "Oct 2025", description: "Added Docker Compose stack and GitHub Actions for lint, tests, and builds" }
  ],
  gallery: [
    {
      src: "/projects/pages/bullseye/images/explorer.png",
      alt: "Explorer Screenshot",
      caption: "Explorer Dashboard"
    },
    {
      src: "/projects/pages/bullseye/images/diffusion.png",
      alt: "Diffusion Network Screenshot",
      caption: "Diffusion Network"
    },
    {
      src: "/projects/pages/bullseye/images/market.png",
      alt: "Market Response Screenshot",
      caption: "Market Response"
    },
    {
      src: "/projects/pages/bullseye/images/research.png",
      alt: "Research Lab Screenshot",
      caption: "Research Lab"
    }
  ]
};
