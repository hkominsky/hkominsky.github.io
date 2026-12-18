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
      label: "Live",
      url: "https://hughkominsky.com/jensen-huang-information-diffusion/"
    },
    {
      type: "link",
      label: "Paper",
      url: "https://github.com/hkominsky/jensen-huang-information-diffusion/blob/main/paper.md"
    },
    {
      type: "link",
      label: "GitHub",
      url: "https://github.com/hkominsky/jensen-huang-information-diffusion"
    }
  ],
  overview: [
    "Information Diffusion is an event study of how fast Nvidia's stock priced eight news events about Jensen Huang in late 2026, and how that news spread to 30 related stocks and sector funds. Using two years of 1-minute prices, I compared each event with the same time of day on about 410 earlier trading days, net of the market. Five of the eight stood out, from -6.7% to +15.7%, and in four of those five, half of the 30-minute move came within about a minute. I also forecast Nvidia's volatility with gradient-boosted trees and ridge regression, which cut the standard benchmark's error by 3% and 6%, and used PCA to find three common forces behind the 31 tickers. The results are published as a short paper and an interactive chart page."
  ],
  techStack: [
    "Python",
    "Pandas",
    "NumPy",
    "scikit-learn",
    "SciPy",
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
    { date: "Dec 2026", description: "Moved every measurement to 1-minute bars and built the interactive chart page" },
    { date: "Dec 2026", description: "Tested each event against two years of trading days and forecast volatility with machine learning" },
    { date: "Dec 2026", description: "Wrote up the methods, results and limits as a short paper" }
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