import { useState } from "react";

import {
  GraduationCap,
  Globe,
  Building2,
  MapPin,
  Calendar,
  BookOpen,
  Award,
  Target,
  FlaskConical,
  CheckCircle,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Star,
  Library,
  Brain,
} from "lucide-react";


// ========================================
// EDUCATION ICON MAPPING
// ========================================

const educationIcons = {
  graduation: GraduationCap,
  globe: Globe,
  university: Building2,
  research: FlaskConical,
  academic: BookOpen,
};


// ========================================
// EDUCATION STATUS MAPPING
// ========================================

const educationStatusClasses = {
  "In Progress": "education-status-current",
  Planned: "education-status-planned",
  Completed: "education-status-completed",
  Graduated: "education-status-completed",
};


// ========================================
// EDUCATION BRAND MAPPING
// ========================================

const educationBrands = {
  csusm: "education-brand-csusm",
  "university-of-leeds": "education-brand-leeds",
};


// ========================================
// DATE FORMATTING
// ========================================

function formatDateRange(startDate, endDate) {
  if (startDate && endDate) {
    return `${startDate} – ${endDate}`;
  }

  if (startDate) {
    return startDate;
  }

  if (endDate) {
    return endDate;
  }

  return "";
}


// ========================================
// REUSABLE DETAIL SECTION
// ========================================

function EducationDetailSection({
  title,
  icon: Icon,
  items = [],
  className = "",
}) {
  if (items.length === 0) {
    return null;
  }

  return (
    <section
      className={`education-detail-section ${className}`}
    >
      <h4>
        <Icon size={18} aria-hidden="true" />
        {title}
      </h4>

      <ul className="education-detail-list">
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
// REUSABLE ACADEMIC TAG SECTION
// ========================================

function EducationTagSection({
  title,
  icon: Icon,
  items = [],
  tagClass = "education-competency-tag",
  className = "",
}) {
  if (items.length === 0) {
    return null;
  }

  return (
    <section
      className={`education-tag-section ${className}`}
    >
      <h4>
        <Icon size={18} aria-hidden="true" />
        {title}
      </h4>

      <div className="education-tags">
        {items.map((item) => (
          <span
            key={item}
            className={tagClass}
          >
            {item}
          </span>
        ))}
      </div>
    </section>
  );
}


// ========================================
// MAIN EDUCATION CARD
// ========================================

export default function EducationCard({
  education,
}) {
  const [expanded, setExpanded] =
    useState(false);

  const Icon =
    educationIcons[education.icon] ||
    GraduationCap;

  const brandClass =
    educationBrands[education.id] ||
    "education-brand-default";

  const statusClass =
    educationStatusClasses[education.status] ||
    "education-status-other";

  const dateRange = formatDateRange(
    education.startDate,
    education.endDate
  );

  const competencies =
    education.competencies || [];

  const visibleCompetencies =
    competencies.slice(0, 6);

  const additionalCompetencies =
    competencies.slice(6);

  const majors = education.majors || [];

  const minors = education.minors || [];

  const concentrations =
    education.concentrations || [];

  const academicHighlights =
    education.academicHighlights || [];

  const researchAreas =
    education.researchAreas || [];

  const titleId =
    `education-title-${education.id}`;

  const detailsId =
    `education-details-${education.id}`;

  const degreeTitle = education.degree
    ? education.field &&
      education.type !== "International Education"
      ? `${education.degree} in ${education.field}`
      : education.degree
    : education.field || "Academic Education";


  return (
    <article
      className={[
        "card",
        "education-card",
        brandClass,
        education.featured
          ? "featured-education"
          : "",
        expanded
          ? "education-card-expanded"
          : "",
      ]
        .filter(Boolean)
        .join(" ")}
      aria-labelledby={titleId}
    >

      {/* ========================================
          INSTITUTION IMAGE
      ======================================== */}

      {education.image && (
        <div className="education-card-image">
          <img
            src={education.image}
            alt={`${education.institution} campus`}
            loading="lazy"
          />
        </div>
      )}


      {/* ========================================
          INSTITUTION HEADER
      ======================================== */}

      <div className="education-card-header">

        <div className="education-card-icon">
          <Icon
            size={32}
            aria-hidden="true"
          />
        </div>

        <div className="education-header-content">

          <div className="education-badge-row">

            <span className="education-category">
              {education.type}
            </span>

            {education.featured && (
              <span className="education-featured">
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
            className="education-card-title"
          >
            {education.institution}
          </h3>

          {education.location && (
            <div className="education-location">
              <MapPin
                size={16}
                aria-hidden="true"
              />

              <span>
                {education.location}
              </span>
            </div>
          )}

        </div>

      </div>


      {/* ========================================
          STATUS AND DATES
      ======================================== */}

      <div className="education-meta">

        {education.status && (
          <span
            className={`education-status ${statusClass}`}
          >
            {education.status}
          </span>
        )}

        {dateRange && (
          <span className="education-date">
            <Calendar
              size={16}
              aria-hidden="true"
            />

            {dateRange}
          </span>
        )}

      </div>


      {/* ========================================
          DEGREE INFORMATION
      ======================================== */}

      <section className="education-degree-panel">

        <div className="education-degree-heading">

          <GraduationCap
            size={22}
            aria-hidden="true"
          />

          <span>
            Academic Qualification
          </span>

        </div>

        <h4 className="education-degree-title">
          {degreeTitle}
        </h4>

        {education.type ===
          "International Education" &&
          education.field && (
            <p className="education-degree-field">
              Field of Study: {education.field}
            </p>
          )}

        {education.expectedGraduation && (
          <div className="education-graduation-date">
            <Calendar
              size={16}
              aria-hidden="true"
            />

            <span>
              Expected Graduation:{" "}
              {education.expectedGraduation}
            </span>
          </div>
        )}


        {/* Academic Major */}

        {majors.length > 0 && (
          <div className="education-qualification-group">

            <h5>
              <BookOpen
                size={16}
                aria-hidden="true"
              />

              Academic Major
            </h5>

            <div className="education-tags">

              {majors.map((major) => (
                <span
                  key={major}
                  className="education-major-tag"
                >
                  {major}
                </span>
              ))}

            </div>

          </div>
        )}


        {/* Academic Minors */}

        {minors.length > 0 && (
          <div className="education-qualification-group">

            <h5>
              <Library
                size={16}
                aria-hidden="true"
              />

              Academic Minors
            </h5>

            <div className="education-tags">

              {minors.map((minor) => (
                <span
                  key={minor}
                  className="education-minor-tag"
                >
                  {minor}
                </span>
              ))}

            </div>

          </div>
        )}


        {/* Planned Advanced Coursework */}

        {concentrations.length > 0 && (
          <div className="education-qualification-group">

            <h5>
              <Brain
                size={16}
                aria-hidden="true"
              />

              {education.status === "Planned"
                ? "Planned Advanced Coursework"
                : "Academic Focus Areas"}

            </h5>

            <div className="education-tags">

              {concentrations.map((item) => (
                <span
                  key={item}
                  className="education-concentration-tag"
                >
                  {item}
                </span>
              ))}

            </div>

            {education.status === "Planned" && (
              <p className="education-coursework-note">
                Planned master's-level modules.
                Subject to final enrollment.
              </p>
            )}

          </div>
        )}

      </section>


      {/* ========================================
          INSTITUTION DESCRIPTION
      ======================================== */}

      {education.description && (
        <p className="education-card-description">
          {education.description}
        </p>
      )}


      {/* ========================================
          ACADEMIC COMPETENCIES
      ======================================== */}

      {visibleCompetencies.length > 0 && (
        <section className="education-competencies">

          <h4>
            <Target
              size={18}
              aria-hidden="true"
            />

            {education.status === "Planned"
              ? "Anticipated Academic Competencies"
              : "Academic Competencies"}

          </h4>

          <div className="education-tags">

            {visibleCompetencies.map(
              (competency) => (
                <span
                  key={competency}
                  className="education-competency-tag"
                >
                  {competency}
                </span>
              )
            )}

            {!expanded &&
              additionalCompetencies.length > 0 && (
                <span className="education-more-tag">
                  +{additionalCompetencies.length} more
                </span>
              )}

          </div>

        </section>
      )}


      {/* ========================================
          EXPANDABLE ACADEMIC DETAILS
      ======================================== */}

      <div
        id={detailsId}
        className="education-expanded-details"
        role="region"
        aria-labelledby={titleId}
        hidden={!expanded}
      >

        <EducationDetailSection
          title="Academic Highlights"
          icon={Award}
          items={academicHighlights}
          className="education-highlights"
        />

        <EducationTagSection
          title={
            education.status === "Planned"
              ? "Additional Anticipated Competencies"
              : "Additional Academic Competencies"
          }
          icon={Target}
          items={additionalCompetencies}
          className="education-additional-competencies"
        />

        <EducationTagSection
          title="Research & Academic Interests"
          icon={FlaskConical}
          items={researchAreas}
          tagClass="education-research-tag"
          className="education-research-areas"
        />

      </div>


      {/* ========================================
          EXPANSION BUTTON
      ======================================== */}

      <button
        type="button"
        className={`education-details-button ${
          expanded ? "expanded" : ""
        }`}
        onClick={() =>
          setExpanded((previous) => !previous)
        }
        aria-expanded={expanded}
        aria-controls={detailsId}
      >

        <span>
          {expanded
            ? "Hide Academic Details"
            : "View Academic Details"}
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


      {/* ========================================
          INSTITUTION WEBSITE
      ======================================== */}

      {education.website && (
        <div className="education-card-footer">

          <a
            href={education.website}
            target="_blank"
            rel="noopener noreferrer"
            className="education-website-link"
          >

            <Building2
              size={16}
              aria-hidden="true"
            />

            Visit University Website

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