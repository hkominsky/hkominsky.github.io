export default {
  title: "Information Diffusion",
  description:
    "An event study of how fast Nvidia's stock priced a run of news about Jensen Huang in late 2026, and how that news spread to related companies and other sectors.",
  heroImage: {
    src: "/projects/pages/information-diffusion/images/information-diffusion.png",
    alt: "Information Diffusion Screenshot"
  },
  info: [
    {
      type: "link",
      label: "GitHub",
      url: "https://github.com/hkominsky/jensen-huang-information-diffusion"
    }
  ],
  overview: [
    "A research study that follows NVDA minute by minute through eight news events, from an hour before each one to four hours after, with the market's own move taken out",
    "The rules and readings were written down before any price was read, and every later change is logged as a dated addition",
    "A second study tracks 29 other tickers in five groups, from chip designers to unrelated sector funds, to measure how much of NVDA's move each group matched and how many minutes later",
    "NVDA priced the surprises within one to five minutes, while related companies matched 8% to 50% of the move, a few minutes behind",
    "A single interactive chart page is built from the result files, with clickable events and groups and a layout that fits phones"
  ],
  techStack: [
    "Python",
    "Pandas",
    "NumPy",
    "SQLite",
    "JavaScript",
    "HTML",
    "CSS",
    "Pytest"
  ],
  timeline: [
    { date: "Dec 2026", description: "Wrote the idea record and fixed the rules before reading any prices" },
    { date: "Dec 2026", description: "Built price storage in SQLite and timed each event from SEC EDGAR filings and press reports" },
    { date: "Dec 2026", description: "Measured NVDA's reaction to all eight events against ordinary trading windows" },
    { date: "Dec 2026", description: "Added the study of how the news spread to related companies and sectors" },
    { date: "Dec 2026", description: "Moved every measurement to 1-minute bars and built the interactive chart page" }
  ],
  gallery: [
    {
      src: "/projects/pages/information-diffusion/images/reaction.png",
      alt: "NVDA Reaction Screenshot",
      caption: "NVDA's Reaction to One Event"
    },
    {
      src: "/projects/pages/information-diffusion/images/spread.png",
      alt: "Spread to Other Stocks Screenshot",
      caption: "Spread to Other Stocks"
    },
    {
      src: "/projects/pages/information-diffusion/images/conclusion.png",
      alt: "Average Spread and Conclusion Screenshot",
      caption: "Average Spread and Conclusion"
    }
  ]
};