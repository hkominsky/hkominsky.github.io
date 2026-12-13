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
    "Information Diffusion is an event study of how fast Nvidia's stock priced eight news events about Jensen Huang in late 2026, and how that news spread to 29 related stocks and sector funds. I fixed the measurement rules in writing before reading any prices, then tracked each event minute by minute, net of the market. NVDA repriced within one to five minutes, while related companies matched 8% to 50% of the move a few minutes later. The results are published as one interactive chart page."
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
    { date: "Nov 2026", description: "Brainstormed the idea and planned out the implementation" },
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
      src: "/projects/pages/information-diffusion/images/average-spread.png",
      alt: "Average Spread Screenshot",
      caption: "Average Spread"
    },
    {
      src: "/projects/pages/information-diffusion/images/conclusion.png",
      alt: "Conclusion Screenshot",
      caption: "Conclusion"
    }
  ]
};