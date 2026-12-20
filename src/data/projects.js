
export const projectCategories = [
  "All Projects",
  "Software Engineering",
  "Cybersecurity",
  "Artificial Intelligence",
  "Data Analytics",
  "Cloud Computing",
  "Research",
];

export const projects = [
  {
    id: "businesspulse",
    title: "BusinessPulse",
    subtitle: "AI-Powered Business Health Dashboard",

    categories: [
      "Software Engineering",
      "Artificial Intelligence",
      "Cybersecurity",
      "Data Analytics",
    ],

    type: "Senior Capstone | Team Project",
    status: "In Development",
    startYear: 2026,
    endYear: 2026,
    role: "Frontend Lead & Security Lead",
    featured: true,

    description:
      "An AI-powered business health dashboard designed to help small businesses monitor financial performance, customer sentiment, and growth opportunities.",

    objective:
      "Develop a centralized, accessible platform that transforms business data into meaningful insights and actionable recommendations.",

    contributions: [
      "Designed and implemented a responsive React frontend.",
      "Developed reusable dashboard components and data visualizations.",
      "Implemented light and dark themes and adjustable font sizes.",
      "Improved accessibility through structured informational tooltips.",
      "Collaborated with backend, database, AI, and cloud integration teams.",
      "Contributed to authentication and security architecture planning.",
    ],

    technologies: [
      "React",
      "Vite",
      "JavaScript",
      "CSS",
      "Recharts",
      "REST APIs",
      "AWS Cognito",
      "Git",
    ],

    results: [
      "Interactive financial and reputation dashboards",
      "Customizable user interface",
      "Accessible informational components",
      "Reusable frontend architecture",
    ],

    github: null,
    demo: null,
    image: null,
  },

  
  {
    id: "f1-championship-prediction",
    title: "Grid Intelligence",
    subtitle: "Motorsport Predictive Analytics Platform",

    categories: [
      "Software Engineering",
      "Artificial Intelligence",
      "Data Analytics",
      "Research",
    ],

    type: "Machine Learning | Independent & Academic Project",
    status: "Ongoing",
    startYear: 2026,
    endYear: 2026,
    role: "Software Engineer & Machine Learning Developer",
    featured: true,

    description:
      "An interactive motorsport predictive analytics platform that uses historical racing data and machine learning to predict championship outcomes, evaluate model performance, and identify influential performance factors.",

    objective:
      "Develop a scalable motorsport intelligence platform that combines predictive machine learning, historical data analysis, and interactive data visualization to investigate championship outcomes across multiple racing series.",

    contributions: [
      "Integrated 13 historical Formula 1 datasets spanning 1950 through 2024.",
      "Engineered 38 predictive features and constructed 7,096 championship observations.",
      "Implemented championship prediction checkpoints at 25%, 50%, and 75% of each season.",
      "Used chronological training, validation, and testing splits to evaluate model generalization.",
      "Addressed significant class imbalance through appropriate evaluation metrics.",
      "Trained and tuned Random Forest and XGBoost classification models.",
      "Compared machine learning performance against a championship standings baseline.",
      "Developed an interactive React dashboard with historical season, checkpoint, and model selection.",
      "Implemented interactive model comparison and feature importance visualizations.",
      "Designed a modular architecture to support multiple motorsport series.",
      "Developed a data validation pipeline that passed 51 validation checks.",
      "Deployed the application using Vercel and GitHub.",
    ],

    technologies: [
      "Python",
      "JavaScript",
      "React",
      "Vite",
      "CSS",
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "Random Forest",
      "XGBoost",
      "Matplotlib",
      "Recharts",
      "Joblib",
      "JSON",
      "Git",
      "GitHub",
      "Vercel",
    ],

    results: [
      "80.56% held-out Top-1 accuracy for Random Forest and XGBoost",
      "100% held-out Top-3 accuracy for Random Forest",
      "7,096 championship observations",
      "38 predictive features",
      "75 historical Formula 1 seasons",
      "1,538 exported test prediction records across two models",
      "51 successful data validation checks",
      "Publicly deployed interactive analytics dashboard",
    ],

    note:
      "The current implementation uses historical Formula 1 data from 1950 through 2024, with held-out testing on seasons from 2013 through 2024. Predictions are generated at 25%, 50%, and 75% season checkpoints. Displayed model scores are not calibrated championship probabilities. The dashboard currently uses precomputed machine learning results rather than live inference.",

    futureWork: [
      "Incorporate the 2025 and 2026 Formula 1 seasons.",
      "Expand predictive analytics to Formula 2 and Formula 3.",
      "Integrate Formula E, IndyCar, NASCAR, MotoGP, and the World Endurance Championship.",
      "Develop series-specific feature engineering and machine learning models.",
      "Implement a backend API for dynamic championship predictions.",
      "Automate motorsport data collection and model updates.",
      "Investigate prediction performance across different regulation eras.",
      "Explore model calibration and additional predictive algorithms.",
    ],

    github:
      "https://github.com/love24-code/projects/tree/main/Motorsport%20predictor",

    demo:
      "https://grid-intelligence-ten.vercel.app/",

    image: null,

    interactive: true,

    embedUrl:
      "https://grid-intelligence-ten.vercel.app/",

    metrics: [
      {
        label: "Top-1 Accuracy",
        value: "80.56%",
      },
      {
        label: "Random Forest Top-3 Accuracy",
        value: "100%",
      },
      {
        label: "Observations",
        value: "7,096",
      },
      {
        label: "Predictive Features",
        value: "38",
      },
    ],
  },


  {
    id: "nba-shot-prediction",
    title: "NBA Shot Outcome Prediction",
    subtitle: "Basketball Analytics & Predictive Modeling",

    categories: [
      "Artificial Intelligence",
      "Data Analytics",
    ],

    type: "Sports Analytics | Technical Project",
    status: "Completed",
    startYear: 2026,
    endYear: 2026,
    role: "Data Analyst & Model Developer",
    featured: true,

    description:
      "A sports analytics project exploring statistical and machine learning approaches to predicting basketball shot outcomes.",

    objective:
      "Investigate relationships between basketball performance variables and successful shot outcomes.",

    contributions: [
      "Processed basketball-related datasets.",
      "Conducted exploratory data analysis.",
      "Investigated relationships between performance variables.",
      "Applied statistical and predictive modeling techniques.",
      "Developed visualizations to communicate findings.",
    ],

    technologies: [
      "Python",
      "R",
      "Pandas",
      "Statistics",
      "Machine Learning",
      "Data Visualization",
    ],

    results: [
      "Exploratory basketball data analysis",
      "Predictive modeling workflow",
      "Statistical performance insights",
    ],

    github: null,
    demo: null,
    image: null,
  },

  {
    id: "ctf-competition",
    title: "Capture the Flag Cybersecurity Competition",
    subtitle: "Competitive Offensive & Defensive Security",

    categories: [
      "Cybersecurity",
    ],

    type: "Cybersecurity | Team Competition",
    status: "Completed",
    startYear: 2026,
    endYear: 2026,
    role: "Cybersecurity Competitor",
    featured: true,

    description:
      "A competitive cybersecurity exercise involving simultaneous offensive and defensive security operations within an authorized competition environment.",

    objective:
      "Protect assigned infrastructure while identifying security weaknesses in opposing competition systems.",

    contributions: [
      "Collaborated within a two-person undergraduate team.",
      "Defended four assigned servers.",
      "Conducted authorized security assessments against four opposing servers.",
      "Applied system administration and cybersecurity techniques.",
      "Managed competing offensive and defensive responsibilities.",
      "Collaborated under time-sensitive competition conditions.",
    ],

    technologies: [
      "Linux",
      "Network Security",
      "System Administration",
      "Vulnerability Assessment",
      "Security Monitoring",
      "Penetration Testing",
    ],

    results: [
      "First-place competition finish",
      "Two-person undergraduate team",
      "Competed against graduate cybersecurity students",
    ],

    github: null,
    demo: null,
    image: null,
  },

  {
    id: "cybersecurity-labs",
    title: "Cybersecurity Labs & Digital Forensics",
    subtitle: "Applied Security Analysis and Investigation",

    categories: [
      "Cybersecurity",
    ],

    type: "Cybersecurity | Technical Project Collection",
    status: "Ongoing",
    startYear: 2026,
    endYear: 2026,
    role: "Security Analyst",
    featured: false,

    description:
      "A collection of authorized cybersecurity laboratory exercises and technical challenges covering network security, digital forensics, software analysis, and system vulnerabilities.",

    objective:
      "Develop practical cybersecurity skills through controlled laboratory environments and simulated investigations.",

    contributions: [
      "Analyzed network traffic and packet captures.",
      "Investigated system logs and security events.",
      "Performed digital forensic analysis.",
      "Examined compiled programs through reverse engineering.",
      "Investigated software and system vulnerabilities.",
      "Documented technical findings and remediation considerations.",
    ],

    technologies: [
      "Wireshark",
      "Linux",
      "Metasploit",
      "Sysmon",
      "Volatility",
      "CyberChef",
      "GDB",
      "JD-GUI",
      "CloudShark",
    ],

    results: [
      "Technical cybersecurity write-ups",
      "Digital forensic investigations",
      "Network traffic analysis",
      "Controlled vulnerability assessments",
    ],

    github: null,
    demo: null,
    image: null,
  },

  {
    id: "healthcare-data-analysis",
    title: "Healthcare Dataset Analysis",
    subtitle: "Healthcare Data Quality & Exploratory Analysis",

    categories: [
      "Data Analytics",
      "Research",
    ],

    type: "Healthcare Analytics | Technical Project",
    status: "Completed",
    startYear: 2026,
    endYear: 2026,
    role: "Data Analyst",
    featured: false,

    description:
      "A healthcare data analysis project focused on preparing patient-related datasets and identifying meaningful patterns through exploratory analysis.",

    objective:
      "Explore how data quality and analytical techniques can support healthcare decision-making.",

    contributions: [
      "Cleaned and organized healthcare datasets.",
      "Investigated missing and inconsistent data.",
      "Conducted exploratory data analysis.",
      "Identified patterns and potential areas for improvement.",
      "Documented analytical findings.",
    ],

    technologies: [
      "Python",
      "Pandas",
      "Excel",
      "Data Cleaning",
      "Exploratory Data Analysis",
      "Data Visualization",
    ],

    results: [
      "Prepared healthcare datasets",
      "Exploratory analysis findings",
      "Data quality assessment",
    ],

    github: null,
    demo: null,
    image: null,
  },

  {
    id: "patient-recovery-ai",
    title: "AI-Assisted Patient Service Recovery",
    subtitle: "Generative AI in Healthcare Operations",

    categories: [
      "Artificial Intelligence",
      "Data Analytics",
      "Research",
    ],

    type: "Healthcare AI | Applied Learning Project",
    status: "Completed",
    startYear: 2026,
    endYear: 2026,
    role: "AI & Healthcare Data Analyst",
    featured: false,

    description:
      "An educational project exploring how generative AI can assist in developing patient service recovery plans using patient feedback.",

    objective:
      "Investigate responsible applications of generative AI in healthcare service improvement.",

    contributions: [
      "Analyzed patient feedback information.",
      "Identified recurring patient service concerns.",
      "Explored generative AI-assisted planning.",
      "Developed a proposed patient service recovery plan.",
      "Considered the importance of human oversight and responsible AI use.",
    ],

    technologies: [
      "Generative AI",
      "Prompt Engineering",
      "Excel",
      "Data Analysis",
      "Healthcare Analytics",
    ],

    results: [
      "AI-assisted service recovery plan",
      "Patient feedback analysis",
      "Healthcare service improvement recommendations",
    ],

    github: null,
    demo: null,
    image: null,
  },

  {
    id: "healthcare-triage-ai",
    title: "AI-Assisted Triage Intervention Planning",
    subtitle: "Responsible AI for Healthcare Workflows",

    categories: [
      "Artificial Intelligence",
      "Research",
    ],

    type: "Healthcare AI | Applied Learning Project",
    status: "Completed",
    startYear: 2026,
    endYear: 2026,
    role: "AI Project Developer",
    featured: false,

    description:
      "An educational project investigating how artificial intelligence can assist with healthcare triage intervention planning.",

    objective:
      "Explore AI-supported healthcare workflows while recognizing the importance of clinical judgment, safety, and human oversight.",

    contributions: [
      "Explored AI-assisted intervention planning.",
      "Investigated healthcare decision-support applications.",
      "Developed a proposed triage intervention plan.",
      "Considered ethical and responsible AI practices.",
    ],

    technologies: [
      "Generative AI",
      "Prompt Engineering",
      "Healthcare Analytics",
      "Responsible AI",
    ],

    results: [
      "Proposed AI-assisted triage intervention plan",
      "Responsible AI considerations",
      "Educational healthcare decision-support workflow",
    ],

    github: null,
    demo: null,
    image: null,
  },

  {
    id: "change-healthcare-case-study",
    title: "Change Healthcare Ransomware Case Study",
    subtitle: "Healthcare Cybersecurity & Critical Infrastructure",

    categories: [
      "Cybersecurity",
      "Research",
    ],

    type: "Cybersecurity | Academic Research",
    status: "Completed",
    startYear: 2026,
    endYear: 2026,
    role: "Cybersecurity Researcher",
    featured: false,

    description:
      "An academic case study examining the 2024 Change Healthcare ransomware incident and its implications for healthcare cybersecurity.",

    objective:
      "Investigate cybersecurity weaknesses, organizational consequences, and security practices relevant to healthcare infrastructure.",

    contributions: [
      "Researched the ransomware incident.",
      "Examined authentication and access control weaknesses.",
      "Analyzed healthcare operational disruptions.",
      "Investigated organizational cybersecurity risks.",
      "Evaluated potential security improvements.",
      "Documented findings in an academic case study.",
    ],

    technologies: [
      "Cybersecurity Research",
      "Risk Assessment",
      "Incident Analysis",
      "Access Control",
      "Critical Infrastructure Security",
    ],

    results: [
      "Academic cybersecurity case study",
      "Healthcare security risk analysis",
      "Security improvement recommendations",
    ],

    github: null,
    demo: null,
    image: null,
  },

  {
    id: "aws-terraform",
    title: "AWS Cloud Infrastructure Deployment",
    subtitle: "Infrastructure as Code & Web Server Deployment",

    categories: [
      "Cloud Computing",
      "Software Engineering",
    ],

    type: "Cloud Computing | Technical Project",
    status: "Completed",
    startYear: 2026,
    endYear: 2026,
    role: "Cloud Infrastructure Developer",
    featured: false,

    description:
      "A cloud infrastructure project exploring AWS EC2, web server deployment, and infrastructure automation using Terraform.",

    objective:
      "Develop practical experience provisioning and configuring cloud-based computing resources.",

    contributions: [
      "Worked with AWS EC2 virtual machines.",
      "Configured Apache web server environments.",
      "Applied infrastructure-as-code concepts using Terraform.",
      "Explored cloud resource configuration and management.",
    ],

    technologies: [
      "Amazon Web Services",
      "AWS EC2",
      "Terraform",
      "Apache",
      "Linux",
      "Infrastructure as Code",
    ],

    results: [
      "Cloud infrastructure configuration",
      "Web server deployment experience",
      "Infrastructure automation workflow",
    ],

    github: null,
    demo: null,
    image: null,
  },

  {
    id: "gcp-cloud-services",
    title: "Google Cloud Platform Infrastructure",
    subtitle: "Cloud Databases & Storage Services",

    categories: [
      "Cloud Computing",
      "Software Engineering",
      "Data Analytics",
    ],

    type: "Cloud Computing | Technical Project",
    status: "Completed",
    startYear: 2026,
    endYear: 2026,
    role: "Cloud & Database Developer",
    featured: false,

    description:
      "A technical project exploring managed cloud databases and storage services through Google Cloud Platform.",

    objective:
      "Develop practical experience working with cloud-based database and storage infrastructure.",

    contributions: [
      "Worked with Google Cloud SQL.",
      "Explored managed relational database services.",
      "Worked with cloud storage resources.",
      "Investigated cloud-based data management workflows.",
    ],

    technologies: [
      "Google Cloud Platform",
      "Cloud SQL",
      "Cloud Storage",
      "SQL",
      "Database Management",
    ],

    results: [
      "Managed cloud database experience",
      "Cloud storage configuration",
      "Cloud-based data management experience",
    ],

    github: null,
    demo: null,
    image: null,
  },
];

export default projects;
