import { useState } from "react";

import {
  Users,
  Award,
  Wallet,
  ShieldCheck,
  HeartHandshake,
  GraduationCap,
  Building2,
  Calendar,
  CheckCircle,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Target,
  BriefcaseBusiness,
  TrendingUp,
  Star,
  ClipboardCheck,
} from "lucide-react";


// ========================================
// ORGANIZATION ICONS
// ========================================

const leadershipIcons = {
  executive: Users,
  financial: Wallet,
  cybersecurity: ShieldCheck,
  mentorship: HeartHandshake,
  education: GraduationCap,
};


// ========================================
// ORGANIZATION BRANDING
// ========================================

const leadershipBrands = {
  delta: "leadership-brand-delta",
  nsbe: "leadership-brand-nsbe",
  university: "leadership-brand-university",
};


// ========================================
// POSITION STATUS STYLING
// ========================================

const statusClasses = {
  Current: "leadership-status-current",
  Previous: "leadership-status-previous",
  Completed: "leadership-status-completed",
};


// ========================================
// DATE FORMATTING
// ========================================

function formatDateRange(startDate, endDate) {

  if (startDate && endDate) {

    if (startDate === endDate) {
      return startDate;
    }

    return `${startDate} – ${endDate}`;
  }

  return startDate || endDate || "";
}


// ========================================
// REUSABLE DETAIL SECTION
// ========================================

function LeadershipDetailSection({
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
      className={[
        "leadership-detail-section",
        className,
      ].filter(Boolean).join(" ")}
    >

      <h4>

        <Icon
          size={19}
          aria-hidden="true"
        />

        {title}

      </h4>

      <ul className="leadership-detail-list">

        {items.map((item, index) => (

          <li key={`${item}-${index}`}>

            <CheckCircle
              size={17}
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
// POSITION SUMMARY COMPONENT
// ========================================

function LeadershipPosition({ position }) {

  const dateRange = formatDateRange(
    position.startDate,
    position.endDate
  );

  const PositionIcon = position.executive
    ? Award
    : BriefcaseBusiness;

  return (
    <div className="leadership-position">

      <div className="leadership-position-main">

        <div className="leadership-position-title">

          <PositionIcon
            size={20}
            aria-hidden="true"
          />

          <div>

            <h4>{position.title}</h4>

            {position.executive && (

              <span className="leadership-executive-label">
                Executive / Officer Position
              </span>

            )}

          </div>

        </div>

        {position.status &&
          position.status !== "Unspecified" && (

            <span
              className={[
                "leadership-position-status",
                statusClasses[position.status] ||
                  "leadership-status-other",
              ].join(" ")}
            >

              {position.status === "Current" && (

                <CheckCircle
                  size={14}
                  aria-hidden="true"
                />

              )}

              {position.status}

            </span>

          )}

      </div>

      {dateRange && (

        <div className="leadership-position-date">

          <Calendar
            size={15}
            aria-hidden="true"
          />

          <span>{dateRange}</span>

        </div>

      )}

    </div>
  );
}


// ========================================
// MAIN LEADERSHIP CARD
// ========================================

export default function LeadershipCard({
  leadership,
}) {

  const [expanded, setExpanded] = useState(false);

  const Icon =
    leadershipIcons[leadership.icon] || Users;

  const brandClass =
    leadershipBrands[leadership.brand] ||
    "leadership-brand-default";

  const positions = leadership.positions || [];

  const competencies =
    leadership.competencies || [];

  const visibleCompetencies =
    competencies.slice(0, 6);

  const additionalCompetencies =
    competencies.slice(6);

  const dateRange = formatDateRange(
    leadership.startDate,
    leadership.endDate
  );

  const titleId =
    `leadership-title-${leadership.id}`;

  const detailsId =
    `leadership-details-${leadership.id}`;

  const cardClasses = [
    "card",
    "leadership-card",
    brandClass,

    leadership.featured
      ? "featured-leadership"
      : "",

    expanded
      ? "leadership-card-expanded"
      : "",
  ].filter(Boolean).join(" ");


  return (
    <article
      className={cardClasses}
      aria-labelledby={titleId}
    >

      {/* ========================================
          ORGANIZATION HEADER
      ======================================== */}

      <div className="leadership-card-header">

        <div className="leadership-card-icon">

          <Icon
            size={32}
            strokeWidth={1.7}
            aria-hidden="true"
          />

        </div>

        <div className="leadership-header-content">

          <div className="leadership-badge-row">

            <span className="leadership-category">
              {leadership.category}
            </span>

            {leadership.featured && (

              <span className="leadership-featured">

                <Star
                  size={14}
                  aria-hidden="true"
                />

                Featured

              </span>

            )}

          </div>

          <h3
            id={titleId}
            className="leadership-card-title"
          >
            {leadership.organization}
          </h3>

          {leadership.institution && (

            <div className="leadership-institution">

              <Building2
                size={17}
                aria-hidden="true"
              />

              <span>
                {leadership.institution}
              </span>

            </div>

          )}

        </div>

      </div>


      {/* ========================================
          ORGANIZATION DATE RANGE
      ======================================== */}

      {dateRange && (

        <div className="leadership-organization-date">

          <Calendar
            size={17}
            aria-hidden="true"
          />

          <span>{dateRange}</span>

        </div>

      )}


      {/* ========================================
          LEADERSHIP POSITIONS
      ======================================== */}

      {positions.length > 0 && (

        <section className="leadership-positions">

          <div className="leadership-section-heading">

            <h4>

              <BriefcaseBusiness
                size={19}
                aria-hidden="true"
              />

              Leadership Positions

            </h4>

            <span className="leadership-position-count">

              {positions.length}{" "}

              {positions.length === 1
                ? "Position"
                : "Positions"}

            </span>

          </div>

          <div className="leadership-position-list">

            {positions.map((position, index) => (

              <LeadershipPosition
                key={`${position.title}-${index}`}
                position={position}
              />

            ))}

          </div>

        </section>

      )}


      {/* ========================================
          ORGANIZATION DESCRIPTION
      ======================================== */}

      <p className="leadership-card-description">

        {leadership.description}

      </p>


      {/* ========================================
          CORE LEADERSHIP COMPETENCIES
      ======================================== */}

      {visibleCompetencies.length > 0 && (

        <section className="leadership-competencies">

          <h4>

            <Target
              size={19}
              aria-hidden="true"
            />

            Leadership Competencies

          </h4>

          <div className="leadership-tags">

            {visibleCompetencies.map((competency) => (

              <span
                key={competency}
                className="leadership-competency-tag"
              >

                {competency}

              </span>

            ))}

            {!expanded &&
              additionalCompetencies.length > 0 && (

                <span className="leadership-more-tag">

                  +{additionalCompetencies.length} more

                </span>

              )}

          </div>

        </section>

      )}


      {/* ========================================
          LEADERSHIP FOCUS AREAS
      ======================================== */}

      {leadership.focusAreas?.length > 0 && (

        <section className="leadership-focus-areas">

          <h4>

            <Target
              size={19}
              aria-hidden="true"
            />

            Leadership Focus Areas

          </h4>

          <div className="leadership-tags">

            {leadership.focusAreas.map((area) => (

              <span
                key={area}
                className="leadership-focus-tag"
              >

                {area}

              </span>

            ))}

          </div>

        </section>

      )}


      {/* ========================================
          EXPANDABLE LEADERSHIP DETAILS
      ======================================== */}

      <div
        id={detailsId}
        className="leadership-expanded-details"
        role="region"
        aria-labelledby={titleId}
        hidden={!expanded}
      >

        {/* ========================================
            POSITION-SPECIFIC RESPONSIBILITIES
        ======================================== */}

        {positions.some(
          (position) =>
            position.responsibilities?.length > 0
        ) && (

          <section className="leadership-responsibilities">

            <h4>

              <ClipboardCheck
                size={20}
                aria-hidden="true"
              />

              Position Responsibilities

            </h4>

            <div className="leadership-responsibility-list">

              {positions.map((position, index) => (

                <LeadershipDetailSection
                  key={`${position.title}-${index}`}
                  title={position.title}
                  icon={
                    position.executive
                      ? Award
                      : BriefcaseBusiness
                  }
                  items={position.responsibilities}
                  className="leadership-position-responsibilities"
                />

              ))}

            </div>

          </section>

        )}


        {/* ========================================
            ORGANIZATIONAL CONTRIBUTIONS
        ======================================== */}

        <LeadershipDetailSection
          title="Organizational Contributions"
          icon={CheckCircle}
          items={leadership.contributions}
          className="leadership-contributions"
        />


        {/* ========================================
            ADDITIONAL COMPETENCIES
        ======================================== */}

        {additionalCompetencies.length > 0 && (

          <section className="leadership-additional-competencies">

            <h4>

              <Target
                size={19}
                aria-hidden="true"
              />

              Additional Competencies

            </h4>

            <div className="leadership-tags">

              {additionalCompetencies.map(
                (competency) => (

                  <span
                    key={competency}
                    className="leadership-competency-tag"
                  >

                    {competency}

                  </span>

                )
              )}

            </div>

          </section>

        )}


        {/* ========================================
            ORGANIZATIONAL IMPACT AREAS
        ======================================== */}

        {leadership.impactAreas?.length > 0 && (

          <section className="leadership-impact-areas">

            <h4>

              <TrendingUp
                size={19}
                aria-hidden="true"
              />

              Organizational Impact Areas

            </h4>

            <div className="leadership-tags">

              {leadership.impactAreas.map((area) => (

                <span
                  key={area}
                  className="leadership-impact-tag"
                >

                  {area}

                </span>

              ))}

            </div>

          </section>

        )}

      </div>


      {/* ========================================
          EXPAND / COLLAPSE BUTTON
      ======================================== */}

      <button
        type="button"
        className={[
          "leadership-details-button",
          expanded ? "expanded" : "",
        ].filter(Boolean).join(" ")}
        onClick={() => setExpanded(
          (previous) => !previous
        )}
        aria-expanded={expanded}
        aria-controls={detailsId}
        aria-label={
          `${expanded ? "Hide" : "View"} leadership details for ${leadership.organization}`
        }
      >

        <span>

          {expanded
            ? "Hide Leadership Details"
            : "View Leadership Details"}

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
          OPTIONAL ORGANIZATION WEBSITE
      ======================================== */}

      {leadership.website && (

        <div className="leadership-organization-link">

          <a
            href={leadership.website}
            target="_blank"
            rel="noopener noreferrer"
            className="leadership-website-link"
          >

            <Building2
              size={17}
              aria-hidden="true"
            />

            Visit Organization Website

            <ExternalLink
              size={15}
              aria-hidden="true"
            />

          </a>

        </div>

      )}

    </article>
  );
}