// ======================================================
// Professional Contact Information
// ======================================================

export const contactProfile = {
  name: "Denay Stokely",

  title: "Computer Scientist & Interdisciplinary Researcher",

  description:
    "I welcome opportunities to connect with professionals, researchers, recruiters, and organizations interested in technology, security, research, and interdisciplinary innovation.",

  email: "navy24u@gmail.com",

  linkedin: "https://www.linkedin.com/in/denay-stokely",

  github: "https://github.com/love24-code",

  githubProjects: "https://github.com/love24-code/projects",

  resume: "/documents/Denay_Stokely_Resume.pdf",

  location: "Chula Vista,California, United States; Phoenix, Arizona, United States",

  availability: {
    employment: true,
    internships: true,
    research: true,
    academicCollaboration: true,
    networking: true,
    projectCollaboration: true,
  },
};


// ======================================================
// Contact Methods
// ======================================================

export const contactMethods = [
  {
    id: "email",
    title: "Email",
    subtitle: "Professional Correspondence",
    icon: "mail",
    description:
      "For employment inquiries, research opportunities, academic collaboration, and general professional correspondence.",
    value: contactProfile.email,
    href: contactProfile.email
      ? `mailto:${contactProfile.email}`
      : null,
    action: "Send an Email",
    external: false,
    featured: true,
    available: Boolean(contactProfile.email),
  },

  {
    id: "linkedin",
    title: "LinkedIn",
    subtitle: "Professional Networking",
    icon: "linkedin",
    description:
      "Connect with me professionally and explore my experience, academic background, leadership, and career development.",
    value: "Denay Stokely",
    href: contactProfile.linkedin,
    action: "Connect on LinkedIn",
    external: true,
    featured: true,
    available: true,
  },

  {
    id: "github",
    title: "GitHub",
    subtitle: "Technical Portfolio",
    icon: "github",
    description:
      "Explore my technical projects, software development work, programming experience, and applied research.",
    value: "love24-code",
    href: contactProfile.github,
    action: "Explore GitHub",
    external: true,
    featured: true,
    available: true,
  },
];


// ======================================================
// Professional Opportunities
// ======================================================

export const professionalOpportunities = [
  {
    id: "software-engineering",
    title: "Software Engineering",
    icon: "code",
    category: "Technical Opportunities",
    description:
      "Opportunities to develop reliable, accessible, and scalable software solutions that address real-world challenges.",
    focusAreas: [
      "Software Development",
      "Frontend Engineering",
      "Full-Stack Development",
      "Systems Engineering",
      "Technical Innovation",
    ],
    relatedPage: "/projects",
  },

  {
    id: "cybersecurity",
    title: "Cybersecurity",
    icon: "shield",
    category: "Technical Opportunities",
    description:
      "Opportunities to contribute to the protection of digital systems, sensitive information, and critical infrastructure.",
    focusAreas: [
      "Security Engineering",
      "Cyber Defense",
      "National Security",
      "Critical Infrastructure Protection",
      "Digital Forensics",
      "Healthcare Cybersecurity",
    ],
    relatedPage: "/certifications",
  },

  {
    id: "artificial-intelligence",
    title: "Applied AI & Machine Learning",
    icon: "brain",
    category: "Technical Opportunities",
    description:
      "Opportunities to apply artificial intelligence and machine learning to complex technical and analytical problems.",
    focusAreas: [
      "Applied Artificial Intelligence",
      "Machine Learning",
      "Predictive Modeling",
      "Model Evaluation",
      "Intelligent Systems",
    ],
    relatedPage: "/projects",
  },

  {
    id: "data-analytics",
    title: "Data & Analytics",
    icon: "chart",
    category: "Technical Opportunities",
    description:
      "Opportunities to transform complex datasets into meaningful insights that support informed decision-making.",
    focusAreas: [
      "Data Engineering",
      "Data Analysis",
      "Statistical Analysis",
      "Data Governance",
      "Sports Analytics",
      "Data Visualization",
    ],
    relatedPage: "/research",
  },

  {
    id: "research-collaboration",
    title: "Research Collaboration",
    icon: "research",
    category: "Research & Academic Opportunities",
    description:
      "Collaborative research opportunities that integrate computing, security, mathematics, and other scientific disciplines.",
    focusAreas: [
      "Cybersecurity Research",
      "Healthcare Cybersecurity",
      "Bioinformatics Security",
      "Computational Political Science",
      "Quantum Computing",
      "Interdisciplinary Research",
    ],
    relatedPage: "/research",
  },

  {
    id: "academic-opportunities",
    title: "Academic Opportunities",
    icon: "education",
    category: "Research & Academic Opportunities",
    description:
      "Opportunities to continue my academic development through graduate education, advanced research, and international collaboration.",
    focusAreas: [
      "Graduate Education",
      "Doctoral Research",
      "Academic Partnerships",
      "International Collaboration",
      "Research Fellowships",
      "Advanced Computing",
    ],
    relatedPage: "/education",
  },
];


// ======================================================
// Professional Engagement
// ======================================================

export const engagementTypes = [
  {
    id: "employment",
    title: "Employment Opportunities",
    icon: "briefcase",
    description:
      "Full-time technical and professional opportunities aligned with my education, experience, and career aspirations.",
  },

  {
    id: "internships",
    title: "Internship Opportunities",
    icon: "building",
    description:
      "Internship and early-career opportunities that support practical experience and professional development.",
  },

  {
    id: "research",
    title: "Research Partnerships",
    icon: "research",
    description:
      "Collaborative investigations addressing complex technological, scientific, and security-related challenges.",
  },

  {
    id: "academic",
    title: "Academic Collaboration",
    icon: "education",
    description:
      "Connections with universities, researchers, academic institutions, and graduate research programs.",
  },

  {
    id: "projects",
    title: "Project Collaboration",
    icon: "code",
    description:
      "Collaborative software, cybersecurity, artificial intelligence, and interdisciplinary technical projects.",
  },

  {
    id: "networking",
    title: "Professional Networking",
    icon: "users",
    description:
      "Meaningful professional connections that encourage knowledge sharing, mentorship, and continued growth.",
  },
];


// ======================================================
// Contact Form Inquiry Types
// ======================================================

export const inquiryTypes = [
  {
    value: "employment",
    label: "Employment Opportunity",
  },
  {
    value: "internship",
    label: "Internship Opportunity",
  },
  {
    value: "research",
    label: "Research Collaboration",
  },
  {
    value: "academic",
    label: "Academic Opportunity",
  },
  {
    value: "project",
    label: "Project Collaboration",
  },
  {
    value: "networking",
    label: "Professional Networking",
  },
  {
    value: "mentorship",
    label: "Mentorship",
  },
  {
    value: "other",
    label: "General Inquiry",
  },
];


// ======================================================
// Professional Resources
// ======================================================

export const professionalResources = [
  {
    id: "resume",
    title: "Professional Resume",
    icon: "download",
    description:
      "Download my resume for an overview of my technical skills, education, experience, and leadership.",
    href: contactProfile.resume,
    action: "Download Resume",
    download: true,
    external: false,
  },

  {
    id: "projects",
    title: "Technical Projects",
    icon: "code",
    description:
      "Explore my software engineering, cybersecurity, artificial intelligence, and data analytics projects.",
    href: "/projects",
    action: "View Projects",
    download: false,
    external: false,
  },

  {
    id: "experience",
    title: "Professional Experience",
    icon: "briefcase",
    description:
      "Learn more about my professional responsibilities, technical contributions, and transferable competencies.",
    href: "/experience",
    action: "View Experience",
    download: false,
    external: false,
  },

  {
    id: "research",
    title: "Research Portfolio",
    icon: "research",
    description:
      "Explore my academic investigations, applied research, and interdisciplinary interests.",
    href: "/research",
    action: "View Research",
    download: false,
    external: false,
  },

  {
    id: "education",
    title: "Academic Background",
    icon: "education",
    description:
      "Review my academic disciplines, coursework, international education plans, and graduate research aspirations.",
    href: "/education",
    action: "View Education",
    download: false,
    external: false,
  },

  {
    id: "certifications",
    title: "Professional Certifications",
    icon: "award",
    description:
      "Explore my professional credentials, technical training, and continuing professional development.",
    href: "/certifications",
    action: "View Certifications",
    download: false,
    external: false,
  },
];


// ======================================================
// Contact Form Configuration
// ======================================================

export const contactFormConfig = {
  endpoint: import.meta.env.VITE_CONTACT_FORM_ENDPOINT || "",

  limits: {
    name: 100,
    email: 254,
    organization: 150,
    subject: 150,
    messageMin: 20,
    messageMax: 3000,
  },

  initialValues: {
    name: "",
    email: "",
    organization: "",
    inquiryType: "",
    subject: "",
    message: "",
  },
};


// ======================================================
// Derived Contact Information
// ======================================================

export const availableContactMethods = contactMethods.filter(
  (method) => method.available
);

export const opportunityCategories = [
  "All Opportunities",
  ...new Set(
    professionalOpportunities.map(
      (opportunity) => opportunity.category
    )
  ),
];

export const professionalFocusAreas = [
  ...new Set(
    professionalOpportunities.flatMap(
      (opportunity) => opportunity.focusAreas
    )
  ),
].sort();

export default contactProfile;