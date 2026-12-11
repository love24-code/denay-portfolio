// ========================================
// EDUCATION & ACADEMIC BACKGROUND
// ========================================

export const education = [
  {
    id: "csusm",

    institution: "California State University San Marcos",

    abbreviation: "CSUSM",

    location: "San Marcos, California, United States",

    type: "Undergraduate Education",

    degree: "Bachelor of Science",

    field: "Computer Science",

    status: "In Progress",

    featured: true,

    icon: "graduation",

    startDate: null,

    endDate: null,

    expectedGraduation: null,

    website: "https://www.csusm.edu/",

    image: null,

    description:
      "Interdisciplinary undergraduate education combining computer science, mathematics, and political science, with an emphasis on technical problem-solving, cybersecurity, artificial intelligence, data analysis, and research.",

    majors: [
      "Computer Science",
    ],

    minors: [
      "Mathematics",
      "Political Science",
    ],

    concentrations: [],

    academicHighlights: [
      "Interdisciplinary education across three academic disciplines.",
      "Undergraduate research involving computational political science and data analysis.",
      "Applied coursework in cybersecurity, artificial intelligence, and software engineering.",
      "Senior capstone development involving an AI-powered business health dashboard.",
      "Academic development through technical projects, professional certifications, and cybersecurity competitions.",
    ],

    competencies: [
      "Software Engineering",
      "Programming",
      "Algorithm Design",
      "Data Analysis",
      "Mathematical Reasoning",
      "Cybersecurity",
      "Artificial Intelligence",
      "Database Management",
      "Research Methodology",
      "Critical Thinking",
      "Interdisciplinary Problem Solving",
    ],

    researchAreas: [
      "Cybersecurity",
      "Artificial Intelligence",
      "Computational Political Science",
      "Data Analytics",
      "National Security",
      "Healthcare Security",
    ],
  },

  // ========================================
  // UNIVERSITY OF LEEDS
  // ========================================

  {
    id: "university-of-leeds",

    institution: "University of Leeds",

    abbreviation: "Leeds",

    location: "Leeds, England, United Kingdom",

    type: "International Education",

    degree: "Study Abroad Programme",

    field: "Computer Science",

    status: "Planned",

    featured: true,

    icon: "globe",

    startDate: "January 2027",

    endDate: "May 2027",

    expectedGraduation: null,

    website: "https://www.leeds.ac.uk/",

    image: null,

    description:
      "International academic experience intended to expand technical knowledge, interdisciplinary research capabilities, and global perspectives through computer science coursework in the United Kingdom.",

    majors: [],

    minors: [],

    concentrations: [
      "Bio-Inspired Computing",
      "Data Mining and Text Analytics",
    ],

    academicHighlights: [
      "Planned international study during the final stage of undergraduate education.",
      "Planned master's-level coursework in advanced computing topics.",
      "Exploration of computational approaches inspired by biological systems.",
      "Development of advanced data mining and text analytics knowledge.",
      "Expansion of international academic and professional perspectives.",
    ],

    competencies: [
      "International Collaboration",
      "Cross-Cultural Communication",
      "Adaptability",
      "Advanced Computing",
      "Data Mining",
      "Text Analytics",
      "Bio-Inspired Computing",
      "Interdisciplinary Research",
    ],

    researchAreas: [
      "Bio-Inspired Computing",
      "Data Mining",
      "Text Analytics",
      "Computational Intelligence",
      "Interdisciplinary Computing",
    ],
  },
];


// ========================================
// ACADEMIC DISCIPLINES
// ========================================

export const academicDisciplines = [
  {
    id: "computer-science",

    title: "Computer Science",

    qualification: "Major",

    icon: "code",

    description:
      "Development of computational systems, algorithms, software applications, intelligent systems, and secure technological solutions.",

    focusAreas: [
      "Software Engineering",
      "Cybersecurity",
      "Artificial Intelligence",
      "Database Systems",
      "Computer Networking",
      "Operating Systems",
      "Algorithms",
    ],
  },

  {
    id: "mathematics",

    title: "Mathematics",

    qualification: "Minor",

    icon: "calculator",

    description:
      "Mathematical foundations supporting computational reasoning, statistical analysis, algorithm development, and quantitative problem-solving.",

    focusAreas: [
      "Linear Algebra",
      "Probability",
      "Statistics",
      "Mathematical Modeling",
      "Quantitative Analysis",
      "Logical Reasoning",
    ],
  },

  {
    id: "political-science",

    title: "Political Science",

    qualification: "Minor",

    icon: "landmark",

    description:
      "Understanding political institutions, governance, public policy, and the relationship between technology, society, and national security.",

    focusAreas: [
      "Political Research",
      "Governance",
      "Public Policy",
      "Political Institutions",
      "National Security",
      "Computational Social Science",
    ],
  },
];


// ========================================
// ACADEMIC COURSEWORK
// ========================================

export const academicCoursework = [
  {
    id: "software-computing",

    title: "Software Engineering & Computing",

    icon: "code",

    category: "Computer Science",

    institutionId: "csusm",

    level: "Undergraduate",

    status: "Undergraduate Coursework",

    description:
      "Foundational and advanced computing coursework supporting software development, computational thinking, and system design.",

    courses: [
      "Software Engineering",
      "Data Structures",
      "Object-Oriented Programming",
      "Programming Languages",
      "Computer Architecture",
      "Operating Systems",
      "Digital Circuits",
    ],

    competencies: [
      "Software Development",
      "Algorithm Design",
      "Object-Oriented Design",
      "System Architecture",
      "Computational Problem Solving",
    ],
  },

  {
    id: "cybersecurity-networking",

    title: "Cybersecurity & Networking",

    icon: "shield",

    category: "Cybersecurity",

    institutionId: "csusm",

    level: "Undergraduate",

    status: "Undergraduate Coursework",

    description:
      "Technical coursework examining computer security, network infrastructure, vulnerabilities, and defensive computing principles.",

    courses: [
      "Computer Security",
      "Computer Networking",
    ],

    competencies: [
      "Network Security",
      "Computer Security",
      "Vulnerability Analysis",
      "Security Principles",
      "Network Architecture",
    ],
  },

  {
    id: "artificial-intelligence",

    title: "Artificial Intelligence & Machine Learning",

    icon: "brain",

    category: "Artificial Intelligence",

    institutionId: "csusm",

    level: "Undergraduate",

    status: "Undergraduate Coursework",

    description:
      "Study of intelligent systems, machine learning algorithms, optimization techniques, and computational decision-making.",

    courses: [
      "Introduction to Artificial Intelligence",
    ],

    topics: [
      "Supervised Learning",
      "Classification",
      "Regression",
      "Neural Networks",
      "Ensemble Learning",
      "Search Algorithms",
      "Optimization",
      "Probability and Uncertainty",
    ],

    competencies: [
      "Machine Learning",
      "Predictive Modeling",
      "Model Evaluation",
      "Artificial Intelligence",
      "Optimization",
    ],
  },

  {
    id: "database-data-analysis",

    title: "Database Systems & Data Analysis",

    icon: "database",

    category: "Data & Analytics",

    institutionId: "csusm",

    level: "Undergraduate",

    status: "Undergraduate Coursework",

    description:
      "Study of structured data management, relational databases, database design, and analytical problem-solving.",

    courses: [
      "Database Systems",
      "Statistics",
    ],

    topics: [
      "SQL",
      "Relational Database Design",
      "Database Normalization",
      "Entity-Relationship Modeling",
      "Database Indexing",
      "Query Optimization",
    ],

    competencies: [
      "Database Management",
      "SQL",
      "Data Modeling",
      "Statistical Analysis",
      "Data Analysis",
    ],
  },

  {
    id: "mathematics-statistics",

    title: "Mathematics & Quantitative Methods",

    icon: "calculator",

    category: "Mathematics",

    institutionId: "csusm",

    level: "Undergraduate",

    status: "Undergraduate Coursework",

    description:
      "Mathematical and statistical foundations supporting computational research, machine learning, and quantitative analysis.",

    courses: [
      "Linear Algebra",
      "Probability and Statistics",
    ],

    competencies: [
      "Mathematical Reasoning",
      "Probability",
      "Statistical Analysis",
      "Quantitative Analysis",
      "Mathematical Modeling",
    ],
  },

  {
    id: "political-science-research",

    title: "Political Science & Social Research",

    icon: "landmark",

    category: "Political Science",

    institutionId: "csusm",

    level: "Undergraduate",

    status: "Undergraduate Coursework",

    description:
      "Interdisciplinary academic development connecting political science, research methodology, governance, and computational analysis.",

    courses: [],

    topics: [
      "Political Institutions",
      "Governance",
      "Public Policy",
      "Political Research",
      "Computational Social Science",
    ],

    competencies: [
      "Research Methodology",
      "Critical Thinking",
      "Political Analysis",
      "Interdisciplinary Research",
      "Data Interpretation",
    ],
  },

  // ========================================
  // PLANNED MASTER'S-LEVEL COURSEWORK
  // ========================================

  {
    id: "bio-inspired-computing",

    title: "Bio-Inspired Computing",

    icon: "network",

    category: "Advanced Computing",

    institutionId: "university-of-leeds",

    level: "Master's Level",

    status: "Planned",

    description:
      "Planned advanced coursework exploring computational approaches inspired by biological processes and natural systems.",

    courses: [
      "Bio-Inspired Computing",
    ],

    competencies: [
      "Bio-Inspired Computing",
      "Computational Intelligence",
      "Optimization",
      "Advanced Computing",
    ],
  },

  {
    id: "data-mining-text-analytics",

    title: "Data Mining and Text Analytics",

    icon: "chart",

    category: "Data & Analytics",

    institutionId: "university-of-leeds",

    level: "Master's Level",

    status: "Planned",

    description:
      "Planned advanced coursework examining computational techniques for extracting meaningful information from data and textual sources.",

    courses: [
      "Data Mining and Text Analytics",
    ],

    competencies: [
      "Data Mining",
      "Text Analytics",
      "Data Analysis",
      "Pattern Recognition",
      "Advanced Computing",
    ],
  },
];


// ========================================
// ACADEMIC ENRICHMENT
// ========================================

export const academicEnrichment = [
  {
    id: "quantum-computing-bridge",

    title: "Quantum Computing Summer Bridge Program",

    organization: "U.S. Department of Energy",

    type: "Academic Enrichment Program",

    icon: "atom",

    status: "Completed",

    date: "Summer 2023",

    featured: true,

    description:
      "Academic enrichment experience introducing quantum computing, supercomputing environments, and computational simulations.",

    activities: [
      "Participated in quantum computing educational activities.",
      "Explored supercomputing environments.",
      "Participated in computational laboratory exercises and simulations.",
      "Developed exposure to emerging computational technologies.",
    ],

    competencies: [
      "Quantum Computing",
      "Supercomputing",
      "Computational Simulation",
      "Emerging Technologies",
      "Scientific Computing",
    ],

    website: null,
  },
];


// ========================================
// INTERDISCIPLINARY ACADEMIC CONNECTIONS
// ========================================

export const academicConnections = [
  {
    id: "computing-mathematics",

    title: "Computer Science & Mathematics",

    icon: "calculator",

    disciplines: [
      "Computer Science",
      "Mathematics",
    ],

    description:
      "Applying mathematical reasoning, probability, statistics, and optimization to computational systems and intelligent algorithms.",

    applications: [
      "Machine Learning",
      "Predictive Analytics",
      "Algorithm Design",
      "Cryptography",
      "Statistical Modeling",
    ],
  },

  {
    id: "computing-political-science",

    title: "Computer Science & Political Science",

    icon: "landmark",

    disciplines: [
      "Computer Science",
      "Political Science",
    ],

    description:
      "Connecting technological systems with governance, national security, public policy, and computational social science.",

    applications: [
      "National Security",
      "Cybersecurity Policy",
      "Political Data Analysis",
      "Computational Social Science",
      "Technology Governance",
    ],
  },

  {
    id: "mathematics-political-science",

    title: "Mathematics & Political Science",

    icon: "chart",

    disciplines: [
      "Mathematics",
      "Political Science",
    ],

    description:
      "Applying quantitative methods and statistical reasoning to political research and the analysis of social and institutional systems.",

    applications: [
      "Quantitative Political Research",
      "Statistical Analysis",
      "Data Interpretation",
      "Research Methodology",
    ],
  },

  {
    id: "interdisciplinary-integration",

    title: "Interdisciplinary Integration",

    icon: "layers",

    disciplines: [
      "Computer Science",
      "Mathematics",
      "Political Science",
    ],

    description:
      "Combining technical, quantitative, and social science perspectives to address complex research and professional challenges.",

    applications: [
      "Cybersecurity Research",
      "National Security Research",
      "Technology Policy",
      "Data-Driven Decision Making",
      "Interdisciplinary Innovation",
    ],
  },
];


// ========================================
// GRADUATE EDUCATION ASPIRATIONS
// ========================================

export const graduateAspirations = {
  primaryField: "Cybersecurity",

  degreeGoals: [
    "Master's Degree",
    "Doctoral Research",
  ],

  description:
    "Pursue advanced education and research in cybersecurity, with an emphasis on protecting critical systems, supporting national security, and addressing emerging security challenges in healthcare and interdisciplinary computing.",

  researchInterests: [
    {
      id: "national-security",

      title: "Cybersecurity & National Security",

      icon: "shield",

      description:
        "Explore cybersecurity challenges involving national security, critical infrastructure, and the protection of sensitive information systems.",
    },

    {
      id: "healthcare-security",

      title: "Healthcare Cybersecurity",

      icon: "heart",

      description:
        "Investigate security challenges affecting healthcare information systems, patient data, and critical healthcare infrastructure.",
    },

    {
      id: "bioinformatics-security",

      title: "Bioinformatics Security",

      icon: "dna",

      description:
        "Explore security and privacy challenges involving biological data, computational biology, and sensitive scientific information.",
    },

    {
      id: "quantum-security",

      title: "Quantum Computing & Cryptography",

      icon: "atom",

      description:
        "Examine emerging computational technologies and their implications for cryptography and future cybersecurity systems.",
    },

    {
      id: "critical-infrastructure",

      title: "Critical Infrastructure Protection",

      icon: "server",

      description:
        "Investigate approaches to securing interconnected systems that support essential organizational and public services.",
    },

    {
      id: "interdisciplinary-research",

      title: "Interdisciplinary Security Research",

      icon: "network",

      description:
        "Integrate computer science, mathematics, and political science to examine complex cybersecurity and technology governance challenges.",
    },
  ],
};


// ========================================
// DYNAMIC EDUCATION CATEGORIES
// ========================================

export const educationCategories = [
  "All Education",
  ...new Set(
    education.map((item) => item.type)
  ),
];


// ========================================
// DYNAMIC COURSEWORK CATEGORIES
// ========================================

export const courseworkCategories = [
  "All Coursework",
  ...new Set(
    academicCoursework.map(
      (item) => item.category
    )
  ),
];


// ========================================
// ACADEMIC LEVELS
// ========================================

export const academicLevels = [
  "All Academic Levels",
  ...new Set(
    academicCoursework.map(
      (item) => item.level
    )
  ),
];


// ========================================
// CONSOLIDATED ACADEMIC COURSES
// ========================================

export const academicCourses = [
  ...new Set(
    academicCoursework.flatMap(
      (item) => item.courses
    )
  ),
].sort();


// ========================================
// CONSOLIDATED ACADEMIC COMPETENCIES
// ========================================

export const academicCompetencies = [
  ...new Set([
    ...education.flatMap(
      (item) => item.competencies
    ),

    ...academicCoursework.flatMap(
      (item) => item.competencies
    ),

    ...academicEnrichment.flatMap(
      (item) => item.competencies
    ),
  ]),
].sort();


// ========================================
// CONSOLIDATED ACADEMIC FOCUS AREAS
// ========================================

export const academicFocusAreas = [
  ...new Set(
    academicDisciplines.flatMap(
      (item) => item.focusAreas
    )
  ),
].sort();


// ========================================
// DEFAULT EXPORT
// ========================================

export default education;