import { useState } from "react";

import {
  Award,
  ShieldCheck,
  Fingerprint,
  Activity,
  Cloud,
  Network,
  ShieldAlert,
  Scale,
  Brain,
  Code2,
  Calendar,
  Building2,
  CheckCircle,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  BookOpen,
  Target,
  Star,
  BadgeCheck,
} from "lucide-react";


// ========================================
// CERTIFICATION ICONS
// ========================================

const certificationIcons = {
  shield: ShieldCheck,
  forensics: Fingerprint,
  operations: Activity,
  cloud: Cloud,
  network: Network,
  vulnerability: ShieldAlert,
  governance: Scale,
  ai: Brain,
  code: Code2,
};


// ========================================
// ISSUER STYLING
// ========================================

const issuerClasses = {
  Google: "issuer-google",
  IBM: "issuer-ibm",
};


// ========================================
// REUSABLE DETAIL SECTION
// ========================================

function CertificationDetailSection({
  title,
  icon: Icon,
  items,
  className = "",
}) {
  if (!items?.length) {
    return null;
  }

  return (
    <section
      className={`certification-detail-section ${className}`}
    >

      <h4>
        <Icon size={19} aria-hidden="true" />
        {title}
      </h4>

      <ul className="certification-detail-list">

        {items.map((item) => (
          <li key={item}>

            <CheckCircle
              size={16}
              aria-hidden="true"
            />

            <span>{item}</span>

          </li>
        ))}

      </ul>

    </section>
  );
}


// ========================================
// CERTIFICATION CARD
// ========================================

export default function CertificationCard({
  certification,
}) {
  const [expanded, setExpanded] = useState(false);

  const Icon =
    certificationIcons[certification.icon] || Award;

  const issuerClass =
    issuerClasses[certification.issuer] ||
    "issuer-default";

  const isProfessional =
    certification.type === "Professional Certificate";

  const isCompleted =
    certification.status === "Completed";

  const titleId =
    `certification-title-${certification.id}`;

  const detailsId =
    `certification-details-${certification.id}`;

  const competencies =
    certification.competencies || [];

  const technologies =
    certification.technologies || [];

  const applications =
    certification.applications || [];

  const visibleCompetencies =
    competencies.slice(0, 4);

  const additionalCompetencies =
    Math.max(competencies.length - 4, 0);


  return (
    <article
      className={[
        "card",
        "certification-card",
        issuerClass,
        certification.featured
          ? "featured-certification"
          : "",
        isProfessional
          ? "professional-certification"
          : "training-certification",
      ]
        .filter(Boolean)
        .join(" ")}
      aria-labelledby={titleId}
    >

      {/* ========================================
          CERTIFICATION HEADER
      ======================================== */}

      <div className="certification-card-header">

        <div className="certification-card-icon">

          <Icon
            size={32}
            strokeWidth={1.7}
            aria-hidden="true"
          />

        </div>

        <div className="certification-header-content">

          <div className="certification-badge-row">

            <span className="certification-category">
              {certification.category}
            </span>

            {certification.featured && (
              <span className="certification-featured">

                <Star
                  size={13}
                  aria-hidden="true"
                />

                Featured

              </span>
            )}

          </div>

          <h3
            id={titleId}
            className="certification-card-title"
          >
            {certification.title}
          </h3>

          <span
            className={[
              "certification-type",
              isProfessional
                ? "professional-type"
                : "training-type",
            ].join(" ")}
          >

            {isProfessional ? (
              <Award
                size={15}
                aria-hidden="true"
              />
            ) : (
              <BookOpen
                size={15}
                aria-hidden="true"
              />
            )}

            {certification.type}

          </span>

        </div>

      </div>


      {/* ========================================
          ISSUING ORGANIZATION
      ======================================== */}

      <div className="certification-issuer-section">

        <div className="certification-issuer-info">

          <div
            className={`certification-issuer-mark ${issuerClass}`}
            aria-hidden="true"
          >
            {certification.issuer === "Google"
              ? "G"
              : certification.issuer === "IBM"
              ? "IBM"
              : certification.issuer.slice(0, 1)}
          </div>

          <div className="certification-issuer-details">

            <span className="certification-issuer-name">
              {certification.issuer}
            </span>

            {certification.platform && (
              <span className="certification-platform">
                {certification.platform}
              </span>
            )}

          </div>

        </div>

        <span
          className={[
            "certification-status",
            isCompleted
              ? "certification-completed"
              : "certification-other-status",
          ].join(" ")}
        >

          {isCompleted && (
            <CheckCircle
              size={15}
              aria-hidden="true"
            />
          )}

          {certification.status}

        </span>

      </div>


      {/* ========================================
          CREDENTIAL METADATA
      ======================================== */}

      {(certification.issueDate ||
        certification.expirationDate) && (

        <div className="certification-meta">

          {certification.issueDate && (
            <div className="certification-meta-item">

              <Calendar
                size={16}
                aria-hidden="true"
              />

              <span>
                Issued: {certification.issueDate}
              </span>

            </div>
          )}

          {certification.expirationDate && (
            <div className="certification-meta-item">

              <Calendar
                size={16}
                aria-hidden="true"
              />

              <span>
                Expires: {certification.expirationDate}
              </span>

            </div>
          )}

        </div>

      )}


      {/* ========================================
          CERTIFICATION DESCRIPTION
      ======================================== */}

      <p className="certification-description">
        {certification.description}
      </p>


      {/* ========================================
          CORE COMPETENCIES
      ======================================== */}

      {competencies.length > 0 && (

        <div className="certification-competencies">

          <h4>

            <Target
              size={18}
              aria-hidden="true"
            />

            Core Competencies

          </h4>

          <div className="certification-tags">

            {visibleCompetencies.map((competency) => (
              <span
                key={competency}
                className="certification-competency-tag"
              >
                {competency}
              </span>
            ))}

            {additionalCompetencies > 0 && !expanded && (
              <span className="certification-more-tag">

                +{additionalCompetencies} more

              </span>
            )}

          </div>

        </div>

      )}


      {/* ========================================
          TECHNOLOGIES
      ======================================== */}

      {technologies.length > 0 && (

        <div className="certification-technologies">

          <h4>

            <Code2
              size={18}
              aria-hidden="true"
            />

            Tools &amp; Technologies

          </h4>

          <div className="certification-tags">

            {technologies.map((technology) => (
              <span
                key={technology}
                className="certification-technology-tag"
              >
                {technology}
              </span>
            ))}

          </div>

        </div>

      )}


      {/* ========================================
          EXPANDABLE DETAILS
      ======================================== */}

      <div
        id={detailsId}
        className="certification-expanded-details"
        role="region"
        aria-labelledby={titleId}
        hidden={!expanded}
      >

        <CertificationDetailSection
          title="Additional Competencies"
          icon={BookOpen}
          items={competencies.slice(4)}
        />

        <CertificationDetailSection
          title="Practical Applications"
          icon={Target}
          items={applications}
          className="certification-applications"
        />


        {/* Credential Information */}

        <section className="certification-credential-information">

          <h4>

            <Award
              size={19}
              aria-hidden="true"
            />

            Credential Information

          </h4>

          <dl className="certification-information-list">

            <div>

              <dt>Issuing Organization</dt>

              <dd>{certification.issuer}</dd>

            </div>

            {certification.platform && (
              <div>

                <dt>Learning Platform</dt>

                <dd>{certification.platform}</dd>

              </div>
            )}

            <div>

              <dt>Credential Type</dt>

              <dd>{certification.type}</dd>

            </div>

            <div>

              <dt>Completion Status</dt>

              <dd>{certification.status}</dd>

            </div>

            {certification.issueDate && (
              <div>

                <dt>Issue Date</dt>

                <dd>{certification.issueDate}</dd>

              </div>
            )}

            {certification.expirationDate && (
              <div>

                <dt>Expiration Date</dt>

                <dd>{certification.expirationDate}</dd>

              </div>
            )}

            {certification.credentialId && (
              <div>

                <dt>Credential ID</dt>

                <dd>{certification.credentialId}</dd>

              </div>
            )}

          </dl>

        </section>

      </div>


      {/* ========================================
          EXPAND / COLLAPSE BUTTON
      ======================================== */}

      <button
        type="button"
        className={[
          "certification-details-button",
          expanded ? "expanded" : "",
        ]
          .filter(Boolean)
          .join(" ")}
        aria-expanded={expanded}
        aria-controls={detailsId}
        aria-label={
          `${expanded ? "Hide" : "View"} credential details for ${certification.title}`
        }
        onClick={() => setExpanded(!expanded)}
      >

        <span>
          {expanded
            ? "Hide Credential Details"
            : "View Credential Details"}
        </span>

        {expanded ? (
          <ChevronUp
            size={19}
            aria-hidden="true"
          />
        ) : (
          <ChevronDown
            size={19}
            aria-hidden="true"
          />
        )}

      </button>


      {/* ========================================
          CREDENTIAL VERIFICATION
      ======================================== */}

      {certification.credentialUrl ? (

        <div className="certification-verification">

          <a
            href={certification.credentialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="certification-verify-link"
            aria-label={
              `Verify ${certification.title} credential (opens in a new tab)`
            }
          >

            <BadgeCheck
              size={18}
              aria-hidden="true"
            />

            Verify Credential

            <ExternalLink
              size={15}
              aria-hidden="true"
            />

          </a>

        </div>

      ) : (

        <div className="certification-verification-note">

          <Building2
            size={16}
            aria-hidden="true"
          />

          <span>
            Issued by {certification.issuer}
          </span>

        </div>

      )}

    </article>
  );
}