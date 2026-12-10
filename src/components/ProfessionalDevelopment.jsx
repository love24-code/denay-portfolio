import { Link } from "react-router-dom";

import {
  ShieldCheck,
  Fingerprint,
  Cloud,
  Scale,
  Brain,
  Code2,
  ArrowRight,
  Award,
  Target,
  CheckCircle,
  BookOpen,
  TrendingUp,
  GraduationCap,
} from "lucide-react";

import { certifications } from "../data/certifications";


// ========================================
// PROFESSIONAL DEVELOPMENT PATHWAYS
// ========================================

const pathways = [
  {
    id: "cybersecurity-operations",

    title: "Cybersecurity Operations",

    icon: ShieldCheck,

    description:
      "Developing foundational and applied knowledge in cybersecurity operations, threat detection, security monitoring, and defensive security practices.",

    credentialIds: [
      "google-cybersecurity",
      "ibm-cybersecurity-analyst",
      "ibm-cybersecurity-fundamentals",
      "ibm-security-operations",
      "ibm-vulnerability-management",
    ],

    focusAreas: [
      "Security Operations",
      "Threat Detection",
      "Security Monitoring",
      "Vulnerability Assessment",
      "Cyber Defense",
    ],

    careerAreas: [
      "Cybersecurity Analysis",
      "Security Operations Centers",
      "Cyber Defense",
      "National Security Technology",
    ],

    link: "/projects",

    linkLabel: "Explore Cybersecurity Projects",
  },

  {
    id: "digital-forensics",

    title: "Digital Forensics & Incident Response",

    icon: Fingerprint,

    description:
      "Building knowledge of cybersecurity investigations, digital evidence analysis, incident response procedures, and forensic examination.",

    credentialIds: [
      "google-cybersecurity",
      "ibm-cybersecurity-analyst",
      "ibm-incident-response-forensics",
      "ibm-security-operations",
    ],

    focusAreas: [
      "Digital Forensics",
      "Incident Investigation",
      "Evidence Analysis",
      "Incident Response",
      "Security Documentation",
    ],

    careerAreas: [
      "Digital Forensics",
      "Incident Response",
      "Cyber Threat Investigation",
      "Security Research",
    ],

    link: "/projects",

    linkLabel: "Explore Security Investigations",
  },

  {
    id: "cloud-infrastructure-security",

    title: "Cloud & Infrastructure Security",

    icon: Cloud,

    description:
      "Expanding technical knowledge of cloud security, network protection, access management, and secure computational infrastructure.",

    credentialIds: [
      "google-cybersecurity",
      "ibm-cloud-security",
      "ibm-system-network-security",
      "ibm-vulnerability-management",
    ],

    focusAreas: [
      "Cloud Security",
      "Network Security",
      "Identity and Access Management",
      "Infrastructure Protection",
      "Security Architecture",
    ],

    careerAreas: [
      "Cloud Security Engineering",
      "Infrastructure Security",
      "Network Security",
      "Security Architecture",
    ],

    link: "/projects",

    linkLabel: "Explore Infrastructure Projects",
  },

  {
    id: "governance-risk-compliance",

    title: "Governance, Risk & Compliance",

    icon: Scale,

    description:
      "Developing an interdisciplinary understanding of organizational security governance, information privacy, regulatory compliance, and risk management.",

    credentialIds: [
      "google-cybersecurity",
      "ibm-cybersecurity-analyst",
      "ibm-governance-risk-compliance",
      "ibm-vulnerability-management",
    ],

    focusAreas: [
      "Data Governance",
      "Risk Management",
      "Regulatory Compliance",
      "Data Privacy",
      "Information Security Policy",
    ],

    careerAreas: [
      "Security Governance",
      "Data Governance",
      "Cybersecurity Policy",
      "Risk and Compliance",
    ],

    link: "/research",

    linkLabel: "Explore Interdisciplinary Research",
  },

  {
    id: "artificial-intelligence",

    title: "Artificial Intelligence",

    icon: Brain,

    description:
      "Building foundational knowledge of artificial intelligence, machine learning, responsible AI practices, and practical applications of intelligent systems.",

    credentialIds: [
      "ibm-ai-fundamentals",
      "ibm-code-generation",
    ],

    focusAreas: [
      "Artificial Intelligence",
      "Machine Learning",
      "Generative AI",
      "Responsible AI",
      "Prompt Engineering",
    ],

    careerAreas: [
      "Applied Artificial Intelligence",
      "Machine Learning Engineering",
      "AI Evaluation",
      "Computational Research",
    ],

    link: "/projects",

    linkLabel: "Explore AI Projects",
  },

  {
    id: "software-engineering",

    title: "Software Engineering & Automation",

    icon: Code2,

    description:
      "Complementing academic software engineering experience with professional training in programming, AI-assisted development, code improvement, and technical automation.",

    credentialIds: [
      "ibm-code-generation",
      "google-cybersecurity",
    ],

    focusAreas: [
      "Software Development",
      "Code Generation",
      "Code Optimization",
      "Python Automation",
      "Code Review",
    ],

    careerAreas: [
      "Software Engineering",
      "Applied AI Engineering",
      "Security Automation",
      "Technical Development",
    ],

    link: "/projects",

    linkLabel: "Explore Software Projects",
  },
];


// ========================================
// REUSABLE PATHWAY CARD
// ========================================

function PathwayCard({ pathway }) {
  const Icon = pathway.icon;

  const relatedCredentials =
    certifications.filter((credential) =>
      pathway.credentialIds.includes(credential.id)
    );

  return (
    <article className="card development-pathway-card">

      {/* Pathway Header */}

      <div className="development-pathway-header">

        <div className="development-pathway-icon">

          <Icon
            size={30}
            strokeWidth={1.7}
            aria-hidden="true"
          />

        </div>

        <div className="development-pathway-heading">

          <span className="development-pathway-count">

            {relatedCredentials.length} Related Credentials

          </span>

          <h3>{pathway.title}</h3>

        </div>

      </div>


      {/* Description */}

      <p className="development-pathway-description">

        {pathway.description}

      </p>


      {/* Related Credentials */}

      <div className="development-pathway-credentials">

        <h4>

          <Award size={18} aria-hidden="true" />

          Supporting Credentials

        </h4>

        <ul className="development-credential-list">

          {relatedCredentials.map((credential) => (

            <li key={credential.id}>

              <CheckCircle
                size={16}
                aria-hidden="true"
              />

              <span>{credential.title}</span>

            </li>

          ))}

        </ul>

      </div>


      {/* Focus Areas */}

      <div className="development-pathway-focus">

        <h4>

          <Target size={18} aria-hidden="true" />

          Technical Focus Areas

        </h4>

        <div className="development-pathway-tags">

          {pathway.focusAreas.map((area) => (

            <span
              key={area}
              className="development-focus-tag"
            >

              {area}

            </span>

          ))}

        </div>

      </div>


      {/* Career Connections */}

      <div className="development-pathway-careers">

        <h4>

          <TrendingUp size={18} aria-hidden="true" />

          Related Career Areas

        </h4>

        <div className="development-pathway-tags">

          {pathway.careerAreas.map((career) => (

            <span
              key={career}
              className="development-career-tag"
            >

              {career}

            </span>

          ))}

        </div>

      </div>


      {/* Navigation Link */}

      <Link
        to={pathway.link}
        className="certification-text-link development-pathway-link"
      >

        {pathway.linkLabel}

        <ArrowRight
          size={17}
          aria-hidden="true"
        />

      </Link>

    </article>
  );
}


// ========================================
// MAIN PROFESSIONAL DEVELOPMENT SECTION
// ========================================

export default function ProfessionalDevelopment() {

  const uniqueFocusAreas = [
    ...new Set(
      pathways.flatMap(
        (pathway) => pathway.focusAreas
      )
    ),
  ];

  const uniqueCareerAreas = [
    ...new Set(
      pathways.flatMap(
        (pathway) => pathway.careerAreas
      )
    ),
  ];

  const supportedCredentials =
    certifications.filter((credential) =>
      pathways.some((pathway) =>
        pathway.credentialIds.includes(credential.id)
      )
    );

  const statistics = [
    {
      label: "Development Pathways",
      value: pathways.length,
      icon: BookOpen,
    },
    {
      label: "Supporting Credentials",
      value: supportedCredentials.length,
      icon: Award,
    },
    {
      label: "Technical Focus Areas",
      value: uniqueFocusAreas.length,
      icon: Target,
    },
    {
      label: "Related Career Areas",
      value: uniqueCareerAreas.length,
      icon: TrendingUp,
    },
  ];

  return (
    <section
      id="professional-development"
      className="professional-development section"
    >

      <div className="container">

        {/* Section Introduction */}

        <p className="eyebrow">

          Structured Professional Growth

        </p>

        <h2 className="section-title">

          Professional Development Pathways

        </h2>

        <div className="accent-line" />

        <p className="section-description">

          My professional credentials support multiple
          interconnected areas of technical development.
          These pathways illustrate how specialized
          training complements my academic studies,
          practical projects, research interests, and
          long-term professional aspirations.

        </p>


        {/* Development Statistics */}

        <div className="development-statistics-grid">

          {statistics.map((statistic) => {
            const Icon = statistic.icon;

            return (
              <div
                key={statistic.label}
                className="development-stat-card"
              >

                <Icon
                  size={28}
                  strokeWidth={1.7}
                  aria-hidden="true"
                />

                <span className="development-stat-value">

                  {statistic.value}

                </span>

                <span className="development-stat-label">

                  {statistic.label}

                </span>

              </div>
            );
          })}

        </div>


        {/* Pathway Cards */}

        <div className="development-pathways-grid">

          {pathways.map((pathway) => (

            <PathwayCard
              key={pathway.id}
              pathway={pathway}
            />

          ))}

        </div>


        {/* Academic and Professional Integration */}

        <div className="development-integration">

          <div className="development-integration-icon">

            <GraduationCap
              size={40}
              strokeWidth={1.5}
              aria-hidden="true"
            />

          </div>

          <div className="development-integration-content">

            <p className="eyebrow">

              Academic &amp; Professional Integration

            </p>

            <h3>

              Bridging Academic Knowledge and
              Professional Practice

            </h3>

            <p>

              My interdisciplinary academic background
              in computer science, mathematics, and
              political science provides a foundation
              for understanding both technical systems
              and their broader organizational and
              societal implications.

            </p>

            <p>

              Professional training complements this
              foundation through specialized learning
              in cybersecurity, artificial intelligence,
              information governance, and software
              engineering.

            </p>

            <p>

              Together, these experiences support my
              continued development toward advanced
              academic study, interdisciplinary research,
              and technical contributions in cybersecurity
              and national security.

            </p>

            <div className="development-integration-actions">

              <Link
                to="/education"
                className="btn btn-primary"
              >

                Explore My Education

                <ArrowRight
                  size={18}
                  aria-hidden="true"
                />

              </Link>

              <Link
                to="/research"
                className="btn btn-secondary"
              >

                Explore My Research

              </Link>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}