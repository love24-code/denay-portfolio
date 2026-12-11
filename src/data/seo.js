/* ======================================================
   CENTRALIZED SEO CONFIGURATION
====================================================== */

export const siteConfig = {
  name: "Denay Stokely",
  initials: "DS",

  title: "Computer Scientist & Interdisciplinary Researcher",

  siteName: "Denay Stokely | Professional Portfolio",

  siteUrl: "https://denay-portfolio.vercel.app",

  description:
    "Explore Denay Stokely's professional portfolio featuring software engineering, cybersecurity, artificial intelligence, data analytics, interdisciplinary research, education, and leadership.",

  author: "Denay Stokely",

  language: "en-US",
  locale: "en_US",

  themeColor: "#102A23",

  socialImage: "/images/social-preview.png",
  socialImageWidth: 1200,
  socialImageHeight: 630,

  socialImageAlt:
    "Denay Stokely professional portfolio featuring computer science, cybersecurity, artificial intelligence, and interdisciplinary research.",

  favicon: "/favicon.svg",

  linkedin:
    "https://www.linkedin.com/in/denay-stokely",

  github:
    "https://github.com/love24-code",

  githubProjects:
    "https://github.com/love24-code/projects",

  resume:
    "/documents/Denay_Stokely_Resume.pdf",
};


/* ======================================================
   PROFESSIONAL KEYWORDS
====================================================== */

export const professionalKeywords = [
  "Denay Stokely",
  "Computer Science",
  "Computer Scientist",
  "Software Engineering",
  "Software Development",
  "Cybersecurity",
  "Artificial Intelligence",
  "Applied AI",
  "Machine Learning",
  "Data Science",
  "Data Analytics",
  "Data Engineering",
  "Interdisciplinary Research",
  "Computational Political Science",
  "Mathematics",
  "Political Science",
  "National Security",
  "Healthcare Cybersecurity",
  "Bioinformatics Security",
  "Quantum Computing",
  "Sports Analytics",
  "California State University San Marcos",
  "CSUSM",
  "University of Leeds",
  "Technical Portfolio",
  "Professional Portfolio",
];


/* ======================================================
   PAGE-SPECIFIC SEO METADATA
====================================================== */

export const pageSEO = {

  /* HOME */

  "/": {
    title:
      "Denay Stokely | Computer Scientist & Researcher",

    description:
      "Explore Denay Stokely's professional portfolio, showcasing expertise and projects in computer science, cybersecurity, applied artificial intelligence, data analytics, and interdisciplinary research.",

    keywords: [
      "Denay Stokely",
      "Computer Scientist",
      "Professional Portfolio",
      "Software Engineering",
      "Cybersecurity",
      "Artificial Intelligence",
      "Research",
    ],

    canonical: "/",
    type: "website",
    index: true,
    follow: true,
  },


  /* ABOUT */

  "/about": {
    title:
      "About Me | Denay Stokely",

    description:
      "Learn about Denay Stokely's interdisciplinary background in computer science, mathematics, and political science, including professional interests, academic experiences, and career aspirations.",

    keywords: [
      "Denay Stokely Biography",
      "Computer Science",
      "Mathematics",
      "Political Science",
      "Interdisciplinary Computing",
      "Professional Background",
      "Career Aspirations",
    ],

    canonical: "/about",
    type: "website",
    index: true,
    follow: true,
  },


  /* PROJECTS */

  "/projects": {
    title:
      "Technical Projects | Denay Stokely",

    description:
      "Explore technical projects in software engineering, cybersecurity, artificial intelligence, machine learning, cloud computing, healthcare technology, and sports analytics.",

    keywords: [
      "Software Engineering Projects",
      "Cybersecurity Projects",
      "Artificial Intelligence Projects",
      "Machine Learning",
      "BusinessPulse",
      "Formula 1 Championship Prediction",
      "NBA Shot Prediction",
      "Healthcare AI",
      "Cloud Computing",
      "React",
      "Python",
      "SQL",
    ],

    canonical: "/projects",
    type: "website",
    index: true,
    follow: true,
  },


  /* PROFESSIONAL EXPERIENCE */

  "/experience": {
    title:
      "Professional Experience | Denay Stokely",

    description:
      "Discover Denay Stokely's professional experience in academic research, artificial intelligence model evaluation, data analysis, peer education, and professional development.",

    keywords: [
      "Professional Experience",
      "Student Researcher",
      "Research Experience",
      "Handshake AI",
      "Artificial Intelligence Evaluation",
      "Data Analysis",
      "Peer Education",
      "Python",
      "SQL",
    ],

    canonical: "/experience",
    type: "website",
    index: true,
    follow: true,
  },


  /* RESEARCH */

  "/research": {
    title:
      "Research Portfolio | Denay Stokely",

    description:
      "Explore interdisciplinary research and projects involving computational political science, cybersecurity, healthcare artificial intelligence, sports analytics, and quantum computing.",

    keywords: [
      "Research Portfolio",
      "Computational Political Science",
      "Cybersecurity Research",
      "Healthcare Cybersecurity",
      "National Security",
      "Artificial Intelligence Research",
      "Sports Analytics",
      "Quantum Computing",
      "Interdisciplinary Research",
    ],

    canonical: "/research",
    type: "website",
    index: true,
    follow: true,
  },


  /* CERTIFICATIONS */

  "/certifications": {
    title:
      "Certifications & Professional Development | Denay Stokely",

    description:
      "Explore professional certifications and technical training in cybersecurity, artificial intelligence, software engineering, digital forensics, cloud security, and security operations.",

    keywords: [
      "Professional Certifications",
      "Google Cybersecurity Certificate",
      "IBM SkillsBuild",
      "Cybersecurity Training",
      "Digital Forensics",
      "Cloud Security",
      "Network Security",
      "Security Operations",
      "Professional Development",
    ],

    canonical: "/certifications",
    type: "website",
    index: true,
    follow: true,
  },


  /* LEADERSHIP */

  "/leadership": {
    title:
      "Leadership & Community Engagement | Denay Stokely",

    description:
      "Discover Denay Stokely's leadership experience through student organizations, executive responsibilities, mentorship, community engagement, and campus involvement.",

    keywords: [
      "Leadership Experience",
      "Student Leadership",
      "Community Engagement",
      "Mentorship",
      "Executive Leadership",
      "Delta Sigma Theta",
      "National Society of Black Engineers",
      "Cybersecurity Club",
      "Campus Involvement",
    ],

    canonical: "/leadership",
    type: "website",
    index: true,
    follow: true,
  },


  /* EDUCATION */

  "/education": {
    title:
      "Education & Academic Background | Denay Stokely",

    description:
      "Explore Denay Stokely's academic background in computer science, mathematics, and political science at California State University San Marcos, planned international study at the University of Leeds, and quantum computing enrichment.",

    keywords: [
      "Computer Science Education",
      "California State University San Marcos",
      "CSUSM",
      "University of Leeds",
      "Study Abroad",
      "Mathematics",
      "Political Science",
      "Bio-Inspired Computing",
      "Data Mining and Text Analytics",
      "Quantum Computing",
      "Academic Research",
    ],

    canonical: "/education",
    type: "website",
    index: true,
    follow: true,
  },


  /* CONTACT */

  "/contact": {
    title:
      "Professional Contact | Denay Stokely",

    description:
      "Connect with Denay Stokely regarding professional opportunities, internships, research partnerships, technical projects, academic collaboration, and professional networking.",

    keywords: [
      "Contact Denay Stokely",
      "Professional Networking",
      "Employment Opportunities",
      "Internship Opportunities",
      "Research Collaboration",
      "Technical Collaboration",
      "Professional Resume",
    ],

    canonical: "/contact",
    type: "website",
    index: true,
    follow: true,
  },
};


/* ======================================================
   NOT FOUND PAGE METADATA
====================================================== */

export const notFoundSEO = {
  title: "Page Not Found | Denay Stokely",

  description:
    "The requested page could not be found. Return to Denay Stokely's professional portfolio to continue exploring.",

  keywords: [],

  canonical: null,
  type: "website",
  index: false,
  follow: true,
};


/* ======================================================
   DEFAULT SEO CONFIGURATION
====================================================== */

export const defaultSEO = {
  title: `${siteConfig.name} | ${siteConfig.title}`,

  description: siteConfig.description,

  keywords: professionalKeywords,

  canonical: "/",

  type: "website",

  index: true,
  follow: true,
};


/* ======================================================
   PATH NORMALIZATION
====================================================== */

export function normalizePath(pathname = "/") {
  const cleanPath = pathname.split(/[?#]/)[0];

  const normalizedPath = cleanPath.replace(/\/+$/, "");

  return normalizedPath || "/";
}


/* ======================================================
   ABSOLUTE URL GENERATOR
====================================================== */

export function getAbsoluteUrl(path = "/") {
  return new URL(path, `${siteConfig.siteUrl}/`).href;
}


/* ======================================================
   PAGE METADATA RETRIEVAL
====================================================== */

export function getPageSEO(pathname = "/") {
  const normalizedPath = normalizePath(pathname);

  const metadata = Object.hasOwn(pageSEO, normalizedPath)
    ? pageSEO[normalizedPath]
    : notFoundSEO;

  const canonicalUrl = metadata.canonical
    ? getAbsoluteUrl(metadata.canonical)
    : null;

  return {
    ...defaultSEO,
    ...metadata,

    canonicalUrl,

    socialImage: getAbsoluteUrl(
      siteConfig.socialImage
    ),

    socialImageWidth:
      siteConfig.socialImageWidth,

    socialImageHeight:
      siteConfig.socialImageHeight,

    socialImageAlt:
      siteConfig.socialImageAlt,

    siteName:
      siteConfig.siteName,

    locale:
      siteConfig.locale,

    author:
      siteConfig.author,

    themeColor:
      siteConfig.themeColor,

    robots: [
      metadata.index ? "index" : "noindex",
      metadata.follow ? "follow" : "nofollow",
    ].join(", "),
  };
}


/* ======================================================
   SITEMAP ROUTES
====================================================== */

export const sitemapRoutes = Object.entries(pageSEO)
  .filter(([, metadata]) => metadata.index)
  .map(([path]) => ({
    path,
    url: getAbsoluteUrl(path),
  }));


/* ======================================================
   SEO STATISTICS
====================================================== */

export const seoStatistics = {
  totalPages: Object.keys(pageSEO).length,

  indexablePages: Object.values(pageSEO)
    .filter((metadata) => metadata.index).length,

  professionalKeywords:
    professionalKeywords.length,

  sitemapEntries:
    sitemapRoutes.length,
};


export default siteConfig;