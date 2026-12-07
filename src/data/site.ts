export const site = {
  name: "Leandro Ordóñez Ante",
  shortName: "Leandro Ordóñez",
  role: "Full Stack Data Scientist",
  employer: "Realo (Immoweb)",
  employerUrl: "https://www.immoweb.be/en",
  portrait: "/archive-assets/f3e8a6b6d849b5c7.webp",
  location: "Gent, Belgium",
  url: "https://leandro.ordonez.tech",
  email: "leandro.ordonez.ante@gmail.com",
  description:
    "Leandro Ordóñez Ante is a Full Stack Data Scientist at Realo (Immoweb) in Gent, Belgium, building pipelines for Belgian real estate listing data.",
  hero: "Making data make sense.",
  intro:
    "I build the systems that turn complex data into something people can actually use.",
  biography:
    "I’m Leandro, a Full Stack Data Scientist with a researcher’s curiosity. I connect data pipelines, machine learning and useful software.",
  journey:
    "From co-founding BitBang Company in Latin America to a PhD at Ghent University’s IDLab, I’ve followed the same question: how can we get from data to understanding, faster?",
  current:
    "I work at Realo (Immoweb) in Gent, Belgium, building pipelines that gather property listing data from the Belgian real estate market.",
  assumptions: [],
  socials: [
    { label: "GitHub", href: "https://github.com/LeandroOrdonez/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/leandroordonez" },
    {
      label: "Google Scholar",
      href: "https://scholar.google.be/citations?user=kxSgexYAAAAJ&hl=en",
    },
  ],
};

export const projects = [
  {
    slug: "explora",
    title: "EXPLORA",
    category: "Distributed systems · Research",
    year: "2020",
    artwork: "explora",
    summary:
      "Making multidimensional data explorable, at the speed of a question.",
    description:
      "Interactive querying of multidimensional data in the context of smart cities, developed through doctoral research at Ghent University.",
    stack: ["Kafka Streams", "Distributed systems", "Data visualization"],
    link: "https://www.mdpi.com/1424-8220/20/9/2737",
    linkLabel: "Read the paper",
    sections: [
      {
        title: "The question",
        text: "Exploring a city’s data means moving between locations, time ranges and measurements. On large live and historical datasets, those interactions can become expensive queries. The research asks how to keep that exploration interactive as the data grows.",
      },
      {
        title: "Follow the exploration",
        text: "EXPLORA studies the data access patterns behind exploratory actions. Rather than treating every request in isolation, the system uses those patterns to guide how multidimensional data is processed and accessed.",
      },
      {
        title: "A distributed perspective",
        text: "The work connects stream processing, multidimensional data and interactive visualization. It forms part of my broader research into workload-driven views, dynamic data transformation and balancing computation between client and server.",
      },
      {
        title: "The published work",
        text: "The research was published in Sensors in 2020, volume 20, article 2737. The paper provides the system design and evaluation. This page is a short introduction, not a substitute for the experimental results.",
      },
    ],
  },
  {
    slug: "myfinance",
    title: "MyFinance",
    category: "Personal project · Full-stack engineering",
    year: "2025",
    artwork: "finance",
    summary:
      "Less spreadsheet ritual. More understanding of where the money goes.",
    description:
      "A private, self-hosted finance dashboard that turns inconsistent bank exports into useful views of everyday finances.",
    stack: ["Python", "FastAPI", "React", "SQLite", "Pandas"],
    link: "https://github.com/LeandroOrdonez/myfinance",
    linkLabel: "View the source",
    writeup: {
      href: "/ideas/my-finance",
      label: "Read the full original MyFinance write-up",
    },
    sections: [
      {
        title: "A practical frustration",
        text: "Bank exports come with inconsistent headers, decimal commas and locale quirks. I wanted a local tool that could ingest messy CSVs and give me decision-ready views without repeating a manual spreadsheet cleanup every month.",
      },
      {
        title: "Private by design",
        text: "MyFinance is a Docker-first FastAPI and React application backed by SQLite. Explicit parsers handle ING and KBC exports; Pandas does the wrangling. The data stays on my own machine.",
      },
      {
        title: "Learning from corrections",
        text: "Category suggestions use text embeddings and nearest neighbors. Confirmed corrections feed back into the suggestion index, improving future suggestions without heavyweight retraining. Analytics include spending trends, projections with guardrails and anomaly detection.",
      },
      {
        title: "What shipped",
        text: "The core functionality was deployed as of the September 2025 write-up. The project also became a test of a disciplined AI-assisted development workflow: small features, shared project context, explicit tests and simple patterns that survive refactoring.",
      },
    ],
  },
  {
    slug: "plotlines",
    title: "Plotlines",
    category: "Personal project · Full-stack engineering",
    year: "2026",
    artwork: "plotlines",
    summary:
      "Meaningful words in. Geometric artwork out.",
    description:
      "A small shop that turns meaningful text into deterministic geometric artwork, printed on posters, notebooks and tote bags.",
    stack: ["Next.js", "TypeScript", "Stripe", "Printful", "Cloudflare R2"],
    link: "https://plotlines.art",
    linkLabel: "Visit plotlines.art",
    sections: [
      {
        title: "Words as data",
        text: "People arrive with a text that already means something: vows, a poem, a letter, a passage from their own writing. Plotlines analyzes that text — word count, sentence structure, sentiment, vocabulary richness, punctuation — and turns those measurements into the composition of a geometric artwork.",
      },
      {
        title: "Deterministic, not generated",
        text: "The artwork is not AI-prompted and not template-based. The same text always produces the same piece in the chosen style — Mondrian, Bauhaus, Minimalist or Shan Shui, a procedural Chinese ink landscape adapted from Ling Dong Huang's {Shan, Shui}* — each with its own curated color palettes. The algorithm, not a model, is the author.",
      },
      {
        title: "What you see is what ships",
        text: "The preview on screen is the product being sold. The browser renders the piece as SVG; on checkout the same artwork is rasterized server-side into a high-DPI, print-ready PNG, stored in Cloudflare R2 and sent to Printful for print-on-demand fulfillment. Stripe handles payment and Resend sends the order confirmation.",
      },
      {
        title: "What shipped",
        text: "Plotlines is live at plotlines.art: paste a text, pick a style and palette, generate the piece, order a framed poster, a hardcover notebook or a canvas tote. The whole flow is designed to happen in a single visit.",
      },
    ],
  },
] as const;

export const publications = [
  {
    year: "2022",
    title:
      "Explora-VR: Content Prefetching for Tile-Based Immersive Video Streaming Applications",
    journal: "Journal of Network and Systems Management",
    href: "https://doi.org/10.1007/s10922-022-09649-5",
  },
  {
    year: "2020",
    title:
      "EXPLORA: Interactive Querying of Multidimensional Data in the Context of Smart Cities",
    journal: "Sensors",
    href: "https://www.mdpi.com/1424-8220/20/9/2737",
  },
  {
    year: "2020",
    title:
      "A Workload-Driven Approach for View Selection in Large Dimensional Datasets",
    journal: "Journal of Network and Systems Management",
    href: "https://doi.org/10.1007/s10922-020-09526-z",
  },
  {
    year: "2019",
    title: "Automatic view selection for distributed dimensional data",
    journal: "IoTBDS",
    href: "https://www.scitepress.org/PublicationsDetail.aspx?ID=WSrr2zJdAbw%3d&t=1",
  },
  {
    year: "2017",
    title:
      "Dynamic data transformation for low latency querying in big data systems",
    journal: "IEEE Big Data",
    href: "https://ieeexplore.ieee.org/abstract/document/8258206",
  },
  {
    year: "2016",
    title:
      "Interactive querying and data visualization for abuse detection in social network sites",
    journal: "ICITST",
    href: "https://ieeexplore.ieee.org/abstract/document/7856676",
  },
  {
    year: "2014",
    title: "A topic modeling approach for web service annotation",
    journal: "Revista Ingenierías Universidad de Medellín",
    href: "http://www.scielo.org.co/scielo.php?script=sci_arttext&pid=S1692-33242014000100011",
  },
  {
    year: "2014",
    title:
      "Web and Telco Service Integration: A Dynamic and Adaptable Approach",
    journal:
      "International Journal of Advanced Computer Science and Applications",
    href: "http://citeseerx.ist.psu.edu/viewdoc/summary?doi=10.1.1.680.4040",
  },
  {
    year: "2014",
    title:
      "Semantic Annotation of SOAP Web Services based on Word Sense Disambiguation Techniques",
    journal: "Ingeniería y Universidad",
    href: "http://www.scielo.org.co/scielo.php?script=sci_arttext&pid=S0123-21262014000200009",
  },
  {
    year: "2012",
    title:
      "Web Resources Recommendation based on Dynamic Prediction of User Consumption on the Social Web",
    journal: "AAAI Spring Symposium",
    href: "https://www.aaai.org/ocs/index.php/SSS/SSS12/paper/viewPaper/4348",
  },
  {
    year: "2012",
    title:
      "Towards the automation of the semantic annotation process for Web services",
    journal: "SWWS",
    href: "https://scholar.google.be/citations?user=kxSgexYAAAAJ&hl=en",
  },
  {
    year: "2012",
    title:
      "Semantic similarity estimation of tasks between telecommunications business processes",
    journal: "Ingeniería y Ciencia",
    href: "http://www.scielo.org.co/scielo.php?pid=S1794-91652012000100004&script=sci_arttext&tlng=pt",
  },
];

export const notes = [
  {
    title: "MyFinance: A self-hosted personal finance dashboard",
    date: "September 21, 2025",
    href: "/work/myfinance",
    tag: "Building in public",
  },
  {
    title: "Interactive querying for spatiotemporal data with Kafka Streams",
    date: "April 5, 2020",
    href: "/ideas/interactive-querying-kafka-streams/",
    tag: "Data engineering",
  },
  {
    title: "Mocking sensor data generator",
    date: "April 1, 2020",
    href: "/ideas/mocking-sensor-data-generator/",
    tag: "Development tools",
  },
  {
    title: "Common procedures and troubleshooting",
    date: "November 11, 2019",
    href: "/ideas/common-procedures-and-troubleshooting/",
    tag: "Working notes",
  },
  {
    title: "Continuous aggregation in Kafka Streams",
    date: "October 17, 2019",
    href: "/ideas/continuous-aggregation-kafka-streams/",
    tag: "Stream processing",
  },
];
