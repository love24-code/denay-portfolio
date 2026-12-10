import { useState } from "react";

import {
  Calendar,
  MapPin,
  Building2,
  BriefcaseBusiness,
  FlaskConical,
  GraduationCap,
  Brain,
  ChevronDown,
  ChevronUp,
  CheckCircle,
  TrendingUp,
  Code2,
  Target,
} from "lucide-react";

// Select an icon based on the experience type.

const experienceIcons = {
  research: FlaskConical,
  education: GraduationCap,
  ai: Brain,
};

// Format employment dates.

function formatExperienceDate(experience) {
  return `${experience.startDate} – ${experience.endDate}`;
}

// Reusable professional experience card.

export default function ExperienceCard({ experience }) {
  const [expanded, setExpanded] = useState(false);

  const Icon =
    experienceIcons[experience.icon] || BriefcaseBusiness;

  const detailsId = `experience-details-${experience.id}`;
  const titleId = `experience-title-${experience.id}`;
  const buttonId = `experience-button-${experience.id}`;

  return (
    <article
      className={`card experience-card ${
        experience.featured ? "featured-experience" : ""
      }`}
      aria-labelledby={titleId}
    >
      {/* Experience Header */}

      <div className="experience-card-header">
        <div className="experience-icon">
          <Icon
            size={32}
            strokeWidth={1.7}
            aria-hidden="true"
          />
        </div>

        <div className="experience-header-content">
          <div className="experience-status-row">
            <span className="experience-category">
              {experience.category}
            </span>

            {experience.current && (
              <span className="experience-current-status">
                <span
                  className="experience-status-dot"
                  aria-hidden="true"
                />
                Current Position
              </span>
            )}
          </div>

          <h3
            id={titleId}
            className="experience-title"
          >
            {experience.title}
          </h3>

          <div className="experience-organization">
            <Building2 size={18} aria-hidden="true" />

            <span>{experience.organization}</span>
          </div>

          {experience.department && (
            <p className="experience-department">
              {experience.department}
            </p>
          )}
        </div>
      </div>

      {/* Employment Information */}

      <div className="experience-meta">
        <span className="experience-date">
          <Calendar size={17} aria-hidden="true" />

          {formatExperienceDate(experience)}
        </span>

        {experience.location && (
          <span className="experience-location">
            <MapPin size={17} aria-hidden="true" />

            {experience.location}
          </span>
        )}
      </div>

      {/* Professional Summary */}

      <p className="experience-description">
        {experience.description}
      </p>

      {/* Technical Tools */}

      {experience.technologies?.length > 0 && (
        <div className="experience-technologies">
          <h4>
            <Code2 size={18} aria-hidden="true" />
            Technologies &amp; Tools
          </h4>

          <div className="experience-tags">
            {experience.technologies.map((technology) => (
              <span
                key={technology}
                className="experience-technology-tag"
              >
                {technology}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Core Professional Skills */}

      {experience.skills?.length > 0 && (
        <div className="experience-core-skills">
          <h4>
            <Target size={18} aria-hidden="true" />
            Core Competencies
          </h4>

          <div className="experience-tags">
            {experience.skills.slice(0, 6).map((skill) => (
              <span
                key={skill}
                className="experience-skill-tag"
              >
                {skill}
              </span>
            ))}

            {experience.skills.length > 6 && !expanded && (
              <span className="experience-more-skills">
                +{experience.skills.length - 6} more
              </span>
            )}
          </div>
        </div>
      )}

      {/* Expandable Experience Details */}

      <div
        id={detailsId}
        className="experience-expanded-details"
        role="region"
        aria-labelledby={titleId}
        hidden={!expanded}
      >
        {/* Career Progression */}

        {experience.progression?.length > 0 && (
          <section className="experience-detail-section">
            <h4>
              <TrendingUp size={20} aria-hidden="true" />
              Career Progression
            </h4>

            <div className="experience-progression">
              {experience.progression.map((position) => (
                <div
                  className="progression-item"
                  key={`${position.title}-${position.startDate}`}
                >
                  <div
                    className="progression-marker"
                    aria-hidden="true"
                  />

                  <div className="progression-content">
                    <span className="progression-date">
                      {position.startDate} – {position.endDate}
                    </span>

                    <h5 className="progression-title">
  {position.title}
</h5>

                    <p>{position.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Professional Responsibilities */}

        {experience.responsibilities?.length > 0 && (
          <section className="experience-detail-section">
            <h4>
              <BriefcaseBusiness
                size={19}
                aria-hidden="true"
              />

              Key Responsibilities
            </h4>

            <ul className="experience-detail-list">
              {experience.responsibilities.map(
                (responsibility) => (
                  <li key={responsibility}>
                    {responsibility}
                  </li>
                )
              )}
            </ul>
          </section>
        )}

        {/* Achievements */}

        {experience.achievements?.length > 0 && (
          <section className="experience-detail-section">
            <h4>
              <CheckCircle size={19} aria-hidden="true" />
              Achievements &amp; Contributions
            </h4>

            <ul className="experience-achievement-list">
              {experience.achievements.map((achievement) => (
                <li key={achievement}>
                  <CheckCircle
                    size={17}
                    aria-hidden="true"
                  />

                  <span>{achievement}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Additional Professional Skills */}

        {experience.skills?.length > 6 && (
          <section className="experience-detail-section">
            <h4>Additional Professional Skills</h4>

            <div className="experience-tags">
              {experience.skills.slice(6).map((skill) => (
                <span
                  key={skill}
                  className="experience-skill-tag"
                >
                  {skill}
                </span>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Single Expand/Collapse Button */}

      <button
        id={buttonId}
        type="button"
        className={`experience-details-button ${
          expanded ? "expanded" : ""
        }`}
        onClick={() =>
          setExpanded((previous) => !previous)
        }
        aria-expanded={expanded}
        aria-controls={detailsId}
        aria-label={
          expanded
            ? `Show less about ${experience.title}`
            : `View experience details for ${experience.title}`
        }
      >
        <span>
          {expanded
            ? "Show Less"
            : "View Experience Details"}
        </span>

        {expanded ? (
          <ChevronUp size={18} aria-hidden="true" />
        ) : (
          <ChevronDown size={18} aria-hidden="true" />
        )}
      </button>
    </article>
  );
}