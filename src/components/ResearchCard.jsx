import { useState } from "react";

import {
  FlaskConical,
  Brain,
  ChartNoAxesCombined,
  HeartPulse,
  ShieldCheck,
  Atom,
  Leaf,
  Calendar,
  Building2,
  UserRound,
  Target,
  BookOpen,
  Code2,
  CheckCircle,
  CircleHelp,
  AlertTriangle,
  Telescope,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  FileText,
  GitBranch,
} from "lucide-react";


// ========================================
// RESEARCH ICONS
// ========================================

const researchIcons = {
  research: FlaskConical,
  ai: Brain,
  analytics: ChartNoAxesCombined,
  healthcare: HeartPulse,
  security: ShieldCheck,
  quantum: Atom,
  biology: Leaf,
};


// ========================================
// DATE FORMATTING
// ========================================

function formatResearchDate(research) {
  if (!research.startDate && !research.endDate) {
    return null;
  }

  if (!research.startDate) {
    return research.endDate;
  }

  if (
    !research.endDate ||
    research.startDate === research.endDate
  ) {
    return research.startDate;
  }

  return `${research.startDate} – ${research.endDate}`;
}


// ========================================
// REUSABLE RESEARCH DETAIL SECTION
// ========================================

function ResearchDetailSection({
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
      className={`research-detail-section ${className}`}
    >
      <h4>
        <Icon size={20} aria-hidden="true" />
        {title}
      </h4>

      <ul className="research-detail-list">
        {items.map((item, index) => (
          <li key={`${title}-${index}`}>
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}


// ========================================
// MAIN RESEARCH CARD
// ========================================

export default function ResearchCard({ research }) {
  const [expanded, setExpanded] = useState(false);

  const Icon =
    researchIcons[research.icon] || FlaskConical;

  const researchDate = formatResearchDate(research);

  const titleId = `research-title-${research.id}`;

  const detailsId = `research-details-${research.id}`;

  const buttonId = `research-button-${research.id}`;

  const statusClass = research.status
    .toLowerCase()
    .replace(/\s+/g, "-");

  const hasDetails = Boolean(
    research.researchQuestions?.length ||
    research.methodologies?.length ||
    research.contributions?.length ||
    research.outcomes?.length ||
    research.limitations?.length ||
    research.futureDirections?.length
  );

  return (
    <article
      className={`card research-card ${
        research.featured ? "featured-research" : ""
      }`}
      aria-labelledby={titleId}
    >

      {/* Research Header */}

      <div className="research-card-header">

        <div className="research-card-icon">
          <Icon
            size={32}
            strokeWidth={1.7}
            aria-hidden="true"
          />
        </div>

        <div className="research-header-content">

          <div className="research-status-row">

            <span className="research-category">
              {research.category}
            </span>

            <span
              className={`research-status ${statusClass}`}
            >
              <span
                className="research-status-dot"
                aria-hidden="true"
              />

              {research.status}
            </span>

          </div>

          <h3
            id={titleId}
            className="research-card-title"
          >
            {research.title}
          </h3>

          {research.subtitle && (
            <p className="research-card-subtitle">
              {research.subtitle}
            </p>
          )}

          <span className="research-type">
            {research.type}
          </span>

        </div>
      </div>


      {/* Research Metadata */}

      <div className="research-meta">

        {research.organization && (
          <span className="research-meta-item">
            <Building2
              size={17}
              aria-hidden="true"
            />

            {research.organization}
          </span>
        )}

        {researchDate && (
          <span className="research-meta-item">
            <Calendar
              size={17}
              aria-hidden="true"
            />

            {researchDate}
          </span>
        )}

        {research.role && (
          <span className="research-meta-item">
            <UserRound
              size={17}
              aria-hidden="true"
            />

            {research.role}
          </span>
        )}

      </div>


      {/* Research Description */}

      <p className="research-description">
        {research.description}
      </p>


      {/* Research Objective */}

      {research.objective && (
        <section className="research-objective">

          <h4>
            <Target size={20} aria-hidden="true" />
            Research Objective
          </h4>

          <p>{research.objective}</p>

        </section>
      )}


      {/* Research Methodologies Preview */}

      {research.methodologies?.length > 0 && (
        <section className="research-methodologies">

          <h4>
            <BookOpen size={19} aria-hidden="true" />
            Research Methodologies
          </h4>

          <div className="research-tags">

            {research.methodologies
              .slice(0, 5)
              .map((methodology) => (
                <span
                  key={methodology}
                  className="research-methodology-tag"
                >
                  {methodology}
                </span>
              ))}

            {research.methodologies.length > 5 &&
              !expanded && (
                <span className="research-more-tag">
                  +{research.methodologies.length - 5} more
                </span>
              )}

          </div>
        </section>
      )}


      {/* Research Technologies */}

      {research.technologies?.length > 0 && (
        <section className="research-technologies">

          <h4>
            <Code2 size={19} aria-hidden="true" />
            Technologies &amp; Tools
          </h4>

          <div className="research-tags">

            {research.technologies.map((technology) => (
              <span
                key={technology}
                className="research-technology-tag"
              >
                {technology}
              </span>
            ))}

          </div>
        </section>
      )}


      {/* Expandable Research Details */}

      {hasDetails && (
        <>
          <div
            id={detailsId}
            className="research-expanded-details"
            role="region"
            aria-labelledby={titleId}
            hidden={!expanded}
          >

            {/* Research Questions */}

            <ResearchDetailSection
              title="Research Questions"
              icon={CircleHelp}
              items={research.researchQuestions}
            />


            {/* Complete Methodologies */}

            {research.methodologies?.length > 5 && (
              <section className="research-detail-section">

                <h4>
                  <BookOpen
                    size={20}
                    aria-hidden="true"
                  />

                  Additional Research Methodologies
                </h4>

                <div className="research-tags">

                  {research.methodologies
                    .slice(5)
                    .map((methodology) => (
                      <span
                        key={methodology}
                        className="research-methodology-tag"
                      >
                        {methodology}
                      </span>
                    ))}

                </div>

              </section>
            )}


            {/* Research Contributions */}

            <ResearchDetailSection
              title="Research Contributions"
              icon={FlaskConical}
              items={research.contributions}
            />


            {/* Research Findings */}

            <ResearchDetailSection
              title="Findings & Outcomes"
              icon={CheckCircle}
              items={research.outcomes}
              className="research-outcomes"
            />


            {/* Research Limitations */}

            <ResearchDetailSection
              title="Research Limitations"
              icon={AlertTriangle}
              items={research.limitations}
              className="research-limitations"
            />


            {/* Future Research Directions */}

            <ResearchDetailSection
              title="Future Research Directions"
              icon={Telescope}
              items={research.futureDirections}
              className="research-future-directions"
            />

          </div>


          {/* Expand / Collapse Button */}

          <button
            id={buttonId}
            type="button"
            className={`research-details-button ${
              expanded ? "expanded" : ""
            }`}
            onClick={() =>
              setExpanded((previous) => !previous)
            }
            aria-expanded={expanded}
            aria-controls={detailsId}
            aria-label={
              expanded
                ? `Show less about ${research.title}`
                : `View research details for ${research.title}`
            }
          >

            <span>
              {expanded
                ? "Show Less"
                : "View Research Details"}
            </span>

            {expanded ? (
              <ChevronUp
                size={18}
                aria-hidden="true"
              />
            ) : (
              <ChevronDown
                size={18}
                aria-hidden="true"
              />
            )}

          </button>
        </>
      )}


      {/* Optional Research Resources */}

      {(research.github ||
        research.paper ||
        research.publication) && (
        <div className="research-resource-links">

          {research.github && (
            <a
              href={research.github}
              target="_blank"
              rel="noopener noreferrer"
              className="research-resource-link"
            >
              <GitBranch
                size={17}
                aria-hidden="true"
              />

              Source Code

              <ExternalLink
                size={14}
                aria-hidden="true"
              />
            </a>
          )}

          {research.paper && (
            <a
              href={research.paper}
              target="_blank"
              rel="noopener noreferrer"
              className="research-resource-link"
            >
              <FileText
                size={17}
                aria-hidden="true"
              />

              Research Paper

              <ExternalLink
                size={14}
                aria-hidden="true"
              />
            </a>
          )}

          {research.publication && (
            <a
              href={research.publication}
              target="_blank"
              rel="noopener noreferrer"
              className="research-resource-link"
            >
              <BookOpen
                size={17}
                aria-hidden="true"
              />

              Publication

              <ExternalLink
                size={14}
                aria-hidden="true"
              />
            </a>
          )}

        </div>
      )}

    </article>
  );
}