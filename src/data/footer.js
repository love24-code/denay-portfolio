import { contactProfile } from "./contact";

// ======================================================
// FOOTER PROFILE
// ======================================================

export const footerProfile = {
  name: contactProfile.name,

  initials: "DS",

  title: contactProfile.title,

  description:
    "Exploring the intersection of computer science, cybersecurity, artificial intelligence, data analytics, and interdisciplinary research.",

  location: contactProfile.location,

  availability:
    "Open to professional opportunities, research partnerships, and interdisciplinary collaboration.",

  developer: contactProfile.name,

  copyrightYear: new Date().getFullYear(),

  resume: contactProfile.resume,
};

// ======================================================
// QUICK NAVIGATION
// ======================================================

export const footerNavigation = [
  {
    id: "home",
    label: "Home",
    path: "/",
    icon: "home",
  },
  {
    id: "about",
    label: "About Me",
    path: "/about",
    icon: "user",
  },
  {
    id: "projects",
    label: "Projects",
    path: "/projects",
    icon: "code",
  },
  {
    id: "experience",
    label: "Experience",
    path: "/experience",
    icon: "briefcase",
  },
  {
    id: "research",
    label: "Research",
    path: "/research",
    icon: "research",
  },
  {
    id: "certifications",
    label: "Certifications",
    path: "/certifications",
    icon: "award",
  },
  {
    id: "leadership",
    label: "Leadership",
    path: "/leadership",
    icon: "users",
  },
  {
    id: "education",
    label: "Education",
    path: "/education",
    icon: "education",
  },
  {
    id: "contact",
    label: "Contact",
    path: "/contact",
    icon: "mail",
  },
];

// ======================================================
// PROFESSIONAL FOCUS AREAS
// ======================================================

export const footerFocusAreas = [
  {
    id: "software-engineering",
    label: "Software Engineering",
    icon: "code",
    path: "/projects",
  },
  {
    id: "cybersecurity",
    label: "Cybersecurity",
    icon: "shield",
    path: "/certifications",
  },
  {
    id: "artificial-intelligence",
    label: "Applied AI & Machine Learning",
    icon: "brain",
    path: "/projects",
  },
  {
    id: "data-analytics",
    label: "Data & Analytics",
    icon: "chart",
    path: "/projects",
  },
  {
    id: "national-security",
    label: "National Security",
    icon: "shield",
    path: "/research",
  },
  {
    id: "interdisciplinary-research",
    label: "Interdisciplinary Research",
    icon: "research",
    path: "/research",
  },
];

// ======================================================
// PROFESSIONAL CONNECTIONS
// ======================================================

export const footerSocialLinks = [
  {
    id: "linkedin",
    label: "LinkedIn",
    icon: "linkedin",
    href: contactProfile.linkedin,
    external: true,
    download: false,
    description: "Connect with Denay Stokely on LinkedIn",
  },
  {
    id: "github",
    label: "GitHub",
    icon: "github",
    href: contactProfile.github,
    external: true,
    download: false,
    description: "Explore Denay Stokely's GitHub profile",
  },
  {
    id: "contact",
    label: "Contact",
    icon: "mail",
    href: "/contact",
    external: false,
    download: false,
    description: "Contact Denay Stokely",
  },
  {
    id: "resume",
    label: "Resume",
    icon: "download",
    href: contactProfile.resume,
    external: false,
    download: true,
    description: "Download Denay Stokely's professional resume",
  },
];

// ======================================================
// PROFESSIONAL RESOURCES
// ======================================================

export const footerResources = [
  {
    id: "resume",
    label: "Download Resume",
    icon: "download",
    href: contactProfile.resume,
    external: false,
    download: true,
  },
  {
    id: "github-projects",
    label: "GitHub Projects",
    icon: "github",
    href: contactProfile.githubProjects,
    external: true,
    download: false,
  },
  {
    id: "research-portfolio",
    label: "Research Portfolio",
    icon: "research",
    href: "/research",
    external: false,
    download: false,
  },
  {
    id: "professional-experience",
    label: "Professional Experience",
    icon: "briefcase",
    href: "/experience",
    external: false,
    download: false,
  },
];

// ======================================================
// FOOTER CALL TO ACTION
// ======================================================

export const footerCTA = {
  eyebrow: "Professional Connections",

  title: "Let's Connect.",

  description:
    "I welcome opportunities to collaborate on technology, cybersecurity, research, and interdisciplinary innovation.",

  primaryAction: {
    label: "Get in Touch",
    path: "/contact",
    icon: "mail",
  },

  secondaryAction: {
    label: "Download Resume",
    href: contactProfile.resume,
    icon: "download",
    download: true,
  },
};

// ======================================================
// FOOTER COPYRIGHT AND ATTRIBUTION
// ======================================================

export const footerLegal = {
  copyright: `© ${new Date().getFullYear()} ${contactProfile.name}. All rights reserved.`,

  attribution: `Designed & developed by ${contactProfile.name}.`,

  technologies: [
    "React",
    "Vite",
    "JavaScript",
    "CSS",
    "Vercel",
  ],
};

// ======================================================
// FOOTER CONFIGURATION
// ======================================================

export const footerConfig = {
  showProfessionalFocus: true,

  showProfessionalResources: true,

  showSocialLinks: true,

  showLocation: true,

  showCallToAction: true,

  showBackToTop: true,

  showDeveloperCredit: true,

  showTechnologies: true,

  resumeFilename: "Denay_Stokely_Resume.pdf",

  backToTopLabel: "Back to Top",
};

// ======================================================
// DERIVED FOOTER DATA
// ======================================================

export const footerStatistics = {
  navigationLinks: footerNavigation.length,

  professionalFocusAreas: footerFocusAreas.length,

  professionalConnections: footerSocialLinks.length,

  professionalResources: footerResources.length,

  developmentTechnologies: footerLegal.technologies.length,
};

export default footerProfile;