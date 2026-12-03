/* Change this file to get your personal Portfolio */

// To change portfolio colors globally go to the  _globalColor.scss file

import splashAnimation from "./assets/lottie/splashAnimation"; // Rename to your file name for custom animation

// Splash Screen

const splashScreen = {
  enabled: false, // set false to disable splash screen
  animation: splashAnimation,
  duration: 2000 // Set animation duration as per your animation
};

// Summary And Greeting Section

const illustration = {
  animated: true // Set to false to use static SVG
};

const greeting = {
  username: "Vivian Hung",
  title: "Hi, I'm Vivian",
  subTitle:
    "Data engineer for sustainability. I turn messy supplier and ESG data into one reliable dataset, build the pipeline and the dashboard, and explain the result to non-technical teams. Python · SQL · Azure & Databricks · LLMs / RAG. Based in Paris, working in English, French and Mandarin.",
  resumeLink: "", // Set to a link (and add src/containers/greeting/resume.pdf) to show the resume button
  displayGreeting: true // Set false to hide this section, defaults to true
};

// Social Media Links

const socialMediaLinks = {
  github: "https://github.com/whung99",
  linkedin: "https://www.linkedin.com/in/weilinghung/",
  gmail: "", // add your professional address here to show the email icon
  display: true // Set true to display this section, defaults to false
};

// Skills Section

const skillsSection = {
  title: "LV 1 · What I Do",
  subTitle: "DATA ENGINEERING, ANALYTICS AND AI FOR DECARBONISATION",
  skills: [
    {
      icon: "bolt",
      text: "Build end-to-end data pipelines that collect, map and clean heterogeneous supplier data into one comparable dataset"
    },
    {
      icon: "leaf",
      text: "Carbon accounting data (GHG Protocol Scope 1–3, CSRD/ESRS): emission factor matching, data quality rules and governance"
    },
    {
      icon: "chart",
      text: "Dashboards and automated reporting in Power BI that business teams can use on their own"
    },
    {
      icon: "robot",
      text: "AI-first prototyping: RAG, multi-agent LLM apps and AI voice agents, shipped fast in hackathons"
    }
  ],

  /* Make Sure to include correct Font Awesome Classname to view your icon
https://fontawesome.com/icons?d=gallery */

  softwareSkills: [
    {skillName: "Python", icon: "code"},
    {skillName: "SQL", icon: "database"},
    {skillName: "Azure", icon: "cloud"},
    {skillName: "Databricks", icon: "layers"},
    {skillName: "Power BI", icon: "chart"},
    {skillName: "GCP", icon: "cloud"},
    {skillName: "Airflow", icon: "wind"},
    {skillName: "LLMs / RAG", icon: "robot"},
    {skillName: "Git", icon: "branch"},
    {skillName: "Carbon accounting", icon: "leaf"}
  ],
  display: true // Set false to hide this section, defaults to true
};

// Education Section

const educationInfo = {
  display: true, // Set false to hide this section, defaults to true
  schools: [
    {
      schoolName: "Mines Paris-PSL & Albert School",
      subHeader: "M.S. Data for Sustainability (dual degree)",
      duration: "2025 – 2027",
      desc: "Data engineering and AI applied to sustainability, alongside an apprenticeship at Stellantis.",
      descBullets: [
        "GCP data engineering (Airflow, Airbyte, Terraform)",
        "Machine learning (TensorFlow), RAG / LLM, DevOps & CI/CD, statistics"
      ]
    },
    {
      schoolName: "ESCP Business School & CentraleSupélec",
      subHeader: "M.S. Industry Transformation Management (dual degree)",
      duration: "2023 – 2025",
      desc: "Operations, supply chain and transformation management, with engineering courses at CentraleSupélec. ESCP Alumni scholarship."
    },
    {
      schoolName: "National Tsing Hua University (Taiwan)",
      subHeader:
        "B.S. Materials Science & Engineering, minor in Industrial Engineering",
      duration: "2018 – 2022",
      desc: "Industrial engineering minor: operations research, quality, production systems."
    }
  ]
};

// Your top 3 proficient stacks/tech experience

const techStack = {
  viewSkillBars: false, //Set it to true to show Proficiency Section
  experience: [],
  displayCodersrank: false // Set true to display codersrank badges section need to changes your username in src/containers/skillProgress/skillProgress.js:17:62, defaults to false
};

// Work experience section

const workExperiences = {
  display: true, //Set it to true to show workExperiences Section
  experience: [
    {
      role: "Decarbonisation Engineer (Apprenticeship, Group Chassis)",
      company: "Stellantis",
      companylogo: require("./assets/images/monoStellantis.png"),
      date: "Sept 2025 – Present",
      desc: "Design and lead a global data platform on Azure and Databricks that turns supplier data reported in different formats and quality levels into one comparable dataset for business decisions.",
      descBullets: [
        "Collect, map and clean worldwide supplier-reported data (upstream Scope 3) with Python and SQL, and match it to emission factor reference data",
        "Use AI/ML approaches to standardise and consolidate the data so it can be refreshed each reporting cycle",
        "Technical contact for business teams and suppliers on data quality; work across departments to turn recurring requests into one shared dataset"
      ]
    },
    {
      role: "Sustainable Data Analyst, ESG Data Governance (Internship)",
      company: "Saint-Gobain",
      companylogo: require("./assets/images/monoSaintGobain.png"),
      date: "Aug 2024 – Feb 2025",
      desc: "Improved ESG data quality by 20% group-wide with one set of collection and validation rules for all subsidiaries.",
      descBullets: [
        "Diagnosed data gaps across subsidiaries and coordinated action plans with IT, Data and Purchasing",
        "Built real-time dashboards on glass recycling flows and energy trend forecasts for the sustainability team"
      ]
    },
    {
      role: "Project Manager, Supply Chain, E-commerce & Purchasing",
      company: "Phrozen 3D Technology",
      companylogo: require("./assets/images/monoPhrozen.png"),
      date: "July 2022 – June 2024",
      desc: "Data and operations for a 3D-printing company selling in the EU, US and Asia.",
      descBullets: [
        "Built real-time e-commerce performance tracking in Power BI (+20% efficiency)",
        "Built a VAT compliance tool connecting the ERP to Power BI that replaced manual checks (–8% tax overpayments)",
        "Redesigned shipping and delivery across three regions using Lean and Six Sigma"
      ]
    }
  ]
};

/* Your Open Source Section to View Your Github Pinned Projects
To know how to get github key look at readme.md */

const openSource = {
  showGithubProfile: "false", // Set true or false to show Contact profile using Github, defaults to true
  display: true // Set false to hide this section, defaults to true
};

// Some big projects you have worked on

const bigProjects = {
  title: "LV 4 · Projects",
  subtitle: "AI and data projects I have built",
  projects: [
    {
      image: require("./assets/images/projEssAI.png"),
      projectName: "EssAI",
      projectDesc:
        "Multi-agent academic research assistant (LangGraph, LangChain, ChromaDB RAG, Chainlit). Agents search arXiv and Semantic Scholar, plan, write, critique and polish a cited answer.",
      footerLink: [
        {name: "View on GitHub", url: "https://github.com/whung99/EssAI"}
      ]
    },
    {
      image: require("./assets/images/projSupplierIQ.png"),
      projectName: "Supplier IQ",
      projectDesc:
        "AI supplier-risk platform for LVMH, 1st place at the Albert School × LVMH Hackathon (Jan 2026): real-time news analysis with Llama 3, a resilience score (rule of law, certifications, near-shoring) and certificate anomaly checks. My part: data modelling and user stories; pitched to LVMH decision-makers.",
      footerLink: [
        {
          name: "View on GitHub",
          url: "https://github.com/echen28/lvmh_hackathon"
        }
      ]
    },
    {
      image: require("./assets/images/projElderly.png"),
      projectName: "Elderly",
      projectDesc:
        "AI phone companion for seniors, built as a team in 48 hours. 1st place at the {Tech: Europe} Paris AI Hackathon (Feb 2026). I worked on needs analysis and user stories through to the working voice-agent prototype.",
      footerLink: [{name: "Visit elderly.cc", url: "https://elderly.cc/"}]
    },
    {
      image: require("./assets/images/projStamp.png"),
      projectName: "Stamp Larry (L'Étudiant)",
      projectDesc:
        "Mobile-first Next.js PWA for the Salon de l'Étudiant: NFC/QR stand scanning, a digital passport, and a real-time lead-scoring dashboard for organisers.",
      footerLink: [
        {
          name: "View on GitHub",
          url: "https://github.com/whung99/app-letudiant"
        }
      ]
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Achievement Section
// Include certificates, talks etc

const achievementSection = {
  title: "LV 6 · Achievements",
  subtitle: "Hackathon wins and certifications",

  achievementsCards: [
    {
      title: "Albert School × LVMH Hackathon, 1st place (Jan 2026)",
      subtitle:
        "Supplier IQ, an AI supplier-risk platform: real-time news analysis with Llama 3, a resilience score and certificate anomaly checks. Led data modelling and user stories, and pitched to LVMH decision-makers.",
      image: require("./assets/images/badgeHackathonLVMH.png"),
      imageAlt: "Hackathon badge",
      footerLink: [
        {name: "GitHub", url: "https://github.com/echen28/lvmh_hackathon"}
      ]
    },
    {
      title: "{Tech: Europe} Paris AI Hackathon, 1st place (Feb 2026)",
      subtitle:
        "Elderly, an AI phone companion for seniors, shipped with a team in 48 hours: from needs analysis and user stories to a working AI voice agent prototype.",
      image: require("./assets/images/badgeHackathonParisAI.png"),
      imageAlt: "Hackathon badge",
      footerLink: [{name: "elderly.cc", url: "https://elderly.cc/"}]
    },
    {
      title: "CSRD Fundamentals (2025)",
      subtitle:
        "Certification on the Corporate Sustainability Reporting Directive and ESRS.",
      image: require("./assets/images/badgeCSRD.png"),
      imageAlt: "CSRD badge",
      footerLink: []
    },
    {
      title: "Six Sigma Yellow Belt",
      subtitle: "Lean Six Sigma process improvement certification.",
      image: require("./assets/images/badgeSixSigma.png"),
      imageAlt: "Six Sigma badge",
      footerLink: []
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Blogs Section

const blogSection = {
  title: "Blogs",
  subtitle: "",
  displayMediumBlogs: "false",
  blogs: [],
  display: false // Set false to hide this section, defaults to true
};

// Talks Sections

const talkSection = {
  title: "TALKS",
  subtitle: "",
  talks: [],
  display: false // Set false to hide this section, defaults to true
};

// Podcast Section

const podcastSection = {
  title: "Podcast",
  subtitle: "",
  podcast: [],
  display: false // Set false to hide this section, defaults to true
};

// Resume Section
const resumeSection = {
  title: "Resume",
  subtitle: "Feel free to download my resume",
  display: false // Set false to hide this section, defaults to true
};

const contactInfo = {
  title: "Continue? · Contact Me",
  subtitle:
    "Open to data, AI and sustainability roles (CDI or PhD) from September 2027. The best way to reach me is LinkedIn.",
  number: "",
  email_address: "" // add your professional address here
};

// Twitter Section

const twitterDetails = {
  userName: "",
  display: false // Set true to display this section, defaults to false
};

const isHireable = true; // Set false if you are not looking for a job. Also isHireable will be display as Open for opportunities: Yes/No in the GitHub footer

export {
  illustration,
  greeting,
  socialMediaLinks,
  splashScreen,
  skillsSection,
  educationInfo,
  techStack,
  workExperiences,
  openSource,
  bigProjects,
  achievementSection,
  blogSection,
  talkSection,
  podcastSection,
  contactInfo,
  twitterDetails,
  isHireable,
  resumeSection
};
