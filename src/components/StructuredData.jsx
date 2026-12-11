import { useEffect } from "react";
import { useLocation } from "react-router-dom";

import {
  siteConfig,
  getPageSEO,
  getAbsoluteUrl,
  normalizePath,
} from "../data/seo";


/* ======================================================
   STRUCTURED DATA CONFIGURATION
====================================================== */

const SCHEMA_SCRIPT_ID = "portfolio-structured-data";

const PERSON_ID = `${siteConfig.siteUrl}/#person`;

const WEBSITE_ID = `${siteConfig.siteUrl}/#website`;


/* ======================================================
   PROFESSIONAL EXPERTISE
====================================================== */

const professionalExpertise = [
  "Computer Science",
  "Software Engineering",
  "Software Development",
  "Cybersecurity",
  "Artificial Intelligence",
  "Machine Learning",
  "Applied Artificial Intelligence",
  "Data Analytics",
  "Data Engineering",
  "Database Systems",
  "Computer Networking",
  "Cloud Computing",
  "Digital Forensics",
  "Network Security",
  "Mathematics",
  "Political Science",
  "Computational Political Science",
  "Interdisciplinary Research",
  "Python",
  "SQL",
  "JavaScript",
  "React",
  "C++",
  "Java",
  "R",
];


/* ======================================================
   RESEARCH INTERESTS
====================================================== */

const researchInterests = [
  "Cybersecurity and National Security",
  "Healthcare Cybersecurity",
  "Bioinformatics Security",
  "Quantum Computing and Cryptography",
  "Critical Infrastructure Protection",
  "Computational Political Science",
  "Sports Analytics",
  "Interdisciplinary Computing",
];


/* ======================================================
   PERSON SCHEMA
====================================================== */

function createPersonSchema() {
  return {
    "@type": "Person",

    "@id": PERSON_ID,

    name: siteConfig.name,

    givenName: "Denay",

    familyName: "Stokely",

    url: getAbsoluteUrl("/"),

    description: siteConfig.description,

    disambiguatingDescription:
      "Computer science student and interdisciplinary researcher with academic interests in mathematics, political science, cybersecurity, artificial intelligence, and data analytics.",

    affiliation: {
      "@type": "CollegeOrUniversity",

      name: "California State University San Marcos",

      alternateName: "CSUSM",

      url: "https://www.csusm.edu/",
    },

    hasOccupation: [
      {
        "@type": "Occupation",

        name: "Student Researcher",

        occupationLocation: {
          "@type": "Country",
          name: "United States",
        },
      },
    ],

    knowsAbout: [
      ...professionalExpertise,
      ...researchInterests,
    ],

    sameAs: [
      siteConfig.linkedin,
      siteConfig.github,
    ].filter(Boolean),

    mainEntityOfPage: {
      "@id": `${getAbsoluteUrl("/")}#webpage`,
    },
  };
}


/* ======================================================
   WEBSITE SCHEMA
====================================================== */

function createWebsiteSchema() {
  return {
    "@type": "WebSite",

    "@id": WEBSITE_ID,

    name: siteConfig.siteName,

    alternateName: "Denay Stokely Portfolio",

    url: getAbsoluteUrl("/"),

    description: siteConfig.description,

    inLanguage: siteConfig.language,

    author: {
      "@id": PERSON_ID,
    },

    publisher: {
      "@id": PERSON_ID,
    },

    copyrightHolder: {
      "@id": PERSON_ID,
    },
  };
}


/* ======================================================
   PAGE DISPLAY NAMES
====================================================== */

const pageNames = {
  "/": "Home",
  "/about": "About Me",
  "/projects": "Technical Projects",
  "/experience": "Professional Experience",
  "/research": "Research Portfolio",
  "/certifications": "Certifications",
  "/leadership": "Leadership",
  "/education": "Education",
  "/contact": "Contact",
};


/* ======================================================
   PAGE SCHEMA TYPES
====================================================== */

const pageSchemaTypes = {
  "/": "ProfilePage",
  "/about": "AboutPage",
  "/projects": "CollectionPage",
  "/experience": "WebPage",
  "/research": "CollectionPage",
  "/certifications": "CollectionPage",
  "/leadership": "WebPage",
  "/education": "WebPage",
  "/contact": "ContactPage",
};


/* ======================================================
   INDIVIDUAL WEBPAGE SCHEMA
====================================================== */

function createWebPageSchema(pathname, metadata) {
  const pageUrl = metadata.canonicalUrl;

  const schema = {
    "@type":
      pageSchemaTypes[pathname] || "WebPage",

    "@id": `${pageUrl}#webpage`,

    url: pageUrl,

    name: metadata.title,

    description: metadata.description,

    inLanguage: siteConfig.language,

    isPartOf: {
      "@id": WEBSITE_ID,
    },

    about: {
      "@id": PERSON_ID,
    },

    author: {
      "@id": PERSON_ID,
    },
  };

  if (pathname === "/" || pathname === "/about") {
    schema.mainEntity = {
      "@id": PERSON_ID,
    };
  }

  if (pathname !== "/") {
    schema.breadcrumb = {
      "@id": `${pageUrl}#breadcrumb`,
    };
  }

  return schema;
}


/* ======================================================
   BREADCRUMB SCHEMA
====================================================== */

function createBreadcrumbSchema(pathname, metadata) {
  if (pathname === "/") {
    return null;
  }

  return {
    "@type": "BreadcrumbList",

    "@id": `${metadata.canonicalUrl}#breadcrumb`,

    itemListElement: [
      {
        "@type": "ListItem",

        position: 1,

        name: "Home",

        item: getAbsoluteUrl("/"),
      },

      {
        "@type": "ListItem",

        position: 2,

        name: pageNames[pathname] || metadata.title,

        item: metadata.canonicalUrl,
      },
    ],
  };
}


/* ======================================================
   COMPLETE STRUCTURED DATA GRAPH
====================================================== */

function createStructuredData(pathname) {
  const normalizedPath = normalizePath(pathname);

  const metadata = getPageSEO(normalizedPath);

  if (!metadata.index || !metadata.canonicalUrl) {
    return null;
  }

  const graph = [
    createPersonSchema(),

    createWebsiteSchema(),

    createWebPageSchema(
      normalizedPath,
      metadata
    ),
  ];

  const breadcrumb = createBreadcrumbSchema(
    normalizedPath,
    metadata
  );

  if (breadcrumb) {
    graph.push(breadcrumb);
  }

  return {
    "@context": "https://schema.org",

    "@graph": graph,
  };
}


/* ======================================================
   STRUCTURED DATA COMPONENT
====================================================== */

export default function StructuredData() {
  const { pathname } = useLocation();

  useEffect(() => {
    const structuredData =
      createStructuredData(pathname);

    let script = document.getElementById(
      SCHEMA_SCRIPT_ID
    );

    // Do not publish structured data on invalid routes.
    if (!structuredData) {
      script?.remove();
      return;
    }

    // Create the JSON-LD script if it does not exist.
    if (!script) {
      script = document.createElement("script");

      script.id = SCHEMA_SCRIPT_ID;

      script.type = "application/ld+json";

      document.head.appendChild(script);
    }

    // Update structured data when navigation occurs.
    script.textContent = JSON.stringify(
      structuredData,
      null,
      2
    );

    return () => {
      script.remove();
    };

  }, [pathname]);

  return null;
}