// Content for the town. Each place is one building on the map.
// kind: work | study | project | connect
window.PLACES = [
  {
    id: "stellantis",
    kind: "work",
    name: "Stellantis",
    sub: "Decarbonisation Engineer · apprenticeship · Group Chassis",
    date: "Sept 2025 – now",
    text:
      "I design and lead a global data platform on Azure and Databricks that turns supplier data reported in many formats into one comparable upstream Scope 3 dataset: collection, mapping, cleaning and emission factor matching.",
    links: []
  },
  {
    id: "saintgobain",
    kind: "work",
    name: "Saint-Gobain",
    sub: "Sustainable Data Analyst · ESG data governance",
    date: "Aug 2024 – Feb 2025",
    text:
      "Improved ESG data quality by 20% group-wide with one set of collection and validation rules, and built dashboards on glass recycling flows.",
    links: []
  },
  {
    id: "phrozen",
    kind: "work",
    name: "Phrozen 3D",
    sub: "Project Manager · supply chain & e-commerce",
    date: "July 2022 – June 2024",
    text:
      "Built real-time e-commerce tracking in Power BI (+20% efficiency) and a VAT compliance tool linking the ERP to Power BI (–8% tax overpayments).",
    links: []
  },
  {
    id: "mines",
    kind: "study",
    name: "Mines Paris-PSL × Albert School",
    sub: "M.S. Data for Sustainability · dual degree",
    date: "2025 – 2027",
    text:
      "Data engineering on GCP (Airflow, Airbyte, Terraform), machine learning, RAG and LLMs, DevOps and CI/CD.",
    links: []
  },
  {
    id: "escp",
    kind: "study",
    name: "ESCP × CentraleSupélec",
    sub: "M.S. Industry Transformation Management · dual degree",
    date: "2023 – 2025",
    text:
      "Operations, supply chain and transformation management, with engineering courses at CentraleSupélec. ESCP Alumni scholarship.",
    links: []
  },
  {
    id: "nthu",
    kind: "study",
    name: "National Tsing Hua University",
    sub: "B.S. Materials Science & Engineering",
    date: "2018 – 2022",
    text: "Minor in Industrial Engineering: operations research, quality, production systems.",
    links: []
  },
  {
    id: "supplieriq",
    kind: "project",
    name: "Supplier IQ",
    sub: "1st place · Albert School × LVMH Hackathon",
    date: "Jan 2026",
    text:
      "AI supplier-risk platform: real-time news analysis with Llama 3, a resilience score (rule of law, certifications, near-shoring) and certificate anomaly checks. My part: data modelling, user stories and the pitch to LVMH.",
    links: [{ label: "GitHub", url: "https://github.com/echen28/lvmh_hackathon" }]
  },
  {
    id: "elderly",
    kind: "project",
    name: "Elderly",
    sub: "1st place · {Tech: Europe} Paris AI Hackathon",
    date: "Feb 2026",
    text:
      "An AI phone companion for seniors, built as a team in 48 hours. I worked from needs analysis and user stories through to the working voice-agent prototype.",
    links: [{ label: "elderly.cc", url: "https://elderly.cc/" }]
  },
  {
    id: "essai",
    kind: "project",
    name: "EssAI",
    sub: "Multi-agent research assistant",
    date: "2026",
    text:
      "LangGraph agents search arXiv and Semantic Scholar, then plan, write, critique and cite an answer. RAG with ChromaDB and a Chainlit UI.",
    links: [{ label: "GitHub", url: "https://github.com/whung99/EssAI" }]
  },
  {
    id: "stamp",
    kind: "project",
    name: "Stamp Larry",
    sub: "L'Étudiant fair app",
    date: "2026",
    text:
      "Mobile-first Next.js PWA for the Salon de l'Étudiant: NFC/QR stand scanning, a digital passport and a real-time lead-scoring dashboard for organisers.",
    links: [{ label: "GitHub", url: "https://github.com/whung99/app-letudiant" }]
  },
  {
    id: "post",
    kind: "connect",
    name: "Post office",
    sub: "Say hello",
    date: "Open to roles from Sept 2027",
    text:
      "Looking for data, AI and sustainability roles (CDI or PhD) from September 2027. English, French and Mandarin.",
    links: [
      { label: "LinkedIn", url: "https://www.linkedin.com/in/weilinghung/" },
      { label: "GitHub", url: "https://github.com/whung99" }
    ]
  }
];

window.KINDS = {
  work: { label: "Work", color: "var(--work)" },
  study: { label: "Study", color: "var(--study)" },
  project: { label: "Side quests", color: "var(--project)" },
  connect: { label: "Connect", color: "var(--connect)" }
};
