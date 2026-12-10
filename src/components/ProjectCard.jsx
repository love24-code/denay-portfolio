
import { useState } from "react";

import {
  Calendar,
  Code2,
  ShieldCheck,
  Brain,
  ChartNoAxesCombined,
  Cloud,
  FlaskConical,
  GitBranch,
  ExternalLink,
  ChevronDown,
  ChevronUp,
  Star,
  Target,
  CheckCircle,
  BriefcaseBusiness,
} from "lucide-react";

// Select an icon based on the project's primary category.

const categoryIcons = {
  "Software Engineering": Code2,
  Cybersecurity: ShieldCheck,
  "Artificial Intelligence": Brain,
  "Data Analytics": ChartNoAxesCombined,
  "Cloud Computing": Cloud,
  Research: FlaskConical,
};

// Format project dates.

function formatProjectDate(project) {
  const startYear = project.startYear ?? project.year;
  const endYear = project.endYear;

  const isOngoing =
    project.status === "Ongoing" ||
    project.status === "In Development";

  if (!startYear) {
    return endYear ? `${endYear}` : null;
  }

  if (endYear) {
    return String(startYear) === String(endYear)
      ? `${startYear}`
      : `${startYear} – ${endYear}`;
  }

  if (isOngoing) {
    return `${startYear} – Present`;
  }

  return `${startYear}`;
}

export default function ProjectCard({ project }) {
  const [expanded, setExpanded] = useState(false);

  const Icon =
    categoryIcons[project.categories?.[0]] || Code2;

  const projectDate = formatProjectDate(project);

  const statusClass = project.status
    .toLowerCase()
    .replace(/\s+/g, "-");

const detailsId = `project-details-${project.id}`;
const titleId = `project-title-${project.id}`;
const buttonId = `project-button-${project.id}`;
  return (
    <article
  aria-labelledby={titleId}
  className={`card project-card ${
    project.featured ? "featured-project" : ""
  }`}
>
      {/* Project Visual */}

      <div className="project-card-visual">
        {project.image ? (
          <img
            src={project.image}
            alt={`${project.title} project preview`}
            className="project-image"
            loading="lazy"
          />
        ) : (
          <div className="project-icon-placeholder">
            <Icon size={56} strokeWidth={1.5} aria-hidden="true" />
          </div>
        )}

        {project.featured && (
          <span className="project-featured-label">
            <Star size={14} aria-hidden="true" />
            Featured Project
          </span>
        )}
      </div>

      {/* Project Content */}

      <div className="project-card-content">

        {/* Date and Status */}

        <div className="project-meta">
          {projectDate && (
            <span className="project-date">
              <Calendar size={16} aria-hidden="true" />
              {projectDate}
            </span>
          )}

          <span
            className={`project-status status-${statusClass}`}
          >
            {project.status}
          </span>
        </div>

        {/* Project Title */}

        <p className="project-type">{project.type}</p>

        <h3
  id={titleId}
  className="project-title"
>
  {project.title}
</h3>

        <p className="project-subtitle">
          {project.subtitle}
        </p>

        {/* Project Role */}

        {project.role && (
          <div className="project-role">
            <BriefcaseBusiness size={17} aria-hidden="true" />
            <span>{project.role}</span>
          </div>
        )}

        {/* Categories */}

        <div className="project-categories">
          {project.categories.map((category) => (
            <span
              className="project-category-tag"
              key={category}
            >
              {category}
            </span>
          ))}
        </div>

        {/* Description */}

        <p className="project-description">
          {project.description}
        </p>

        {/* Technologies */}

        <div className="project-technologies">
          <h4>Technologies &amp; Skills</h4>

          <div className="technology-tags">
            {project.technologies.map((technology) => (
              <span
                className="technology-tag"
                key={technology}
              >
                {technology}
              </span>
            ))}
          </div>
        </div>

        {/* Key Results */}

        {project.results?.length > 0 && (
          <div className="project-key-results">
            <h4>Key Results</h4>

            <ul>
              {project.results.slice(0, 3).map((result) => (
                <li key={result}>
                  <CheckCircle
                    size={16}
                    aria-hidden="true"
                  />
                  <span>{result}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Expandable Project Details */}

        <div
  id={detailsId}
  className="project-expanded-details"
  role="region"
  aria-labelledby={titleId}
  hidden={!expanded}
>
          {project.objective && (
            <section className="project-detail-section">
              <h4>
                <Target size={19} aria-hidden="true" />
                Project Objective
              </h4>

              <p>{project.objective}</p>
            </section>
          )}

          {project.contributions?.length > 0 && (
            <section className="project-detail-section">
              <h4>My Contributions</h4>

              <ul className="project-detail-list">
                {project.contributions.map((contribution) => (
                  <li key={contribution}>
                    {contribution}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {project.results?.length > 0 && (
            <section className="project-detail-section">
              <h4>Results &amp; Accomplishments</h4>

              <ul className="project-detail-list">
                {project.results.map((result) => (
                  <li key={result}>{result}</li>
                ))}
              </ul>
            </section>
          )}

          {project.note && (
            <div className="project-note">
              <h4>Additional Context</h4>
              <p>{project.note}</p>
            </div>
          )}

          {project.futureWork?.length > 0 && (
            <section className="project-detail-section">
              <h4>Future Development</h4>

              <ul className="project-detail-list">
                {project.futureWork.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          )}
        </div>

<button
  id={buttonId}
  type="button"
  className={`project-details-button ${
    expanded ? "expanded" : ""
  }`}
  onClick={() =>
    setExpanded((previous) => !previous)
  }
  aria-expanded={expanded}
  aria-controls={detailsId}
  aria-label={
    expanded
      ? `Show less about ${project.title}`
      : `View project details for ${project.title}`
  }
>
  <span>
    {expanded
      ? "Show Less"
      : "View Project Details"}
  </span>

  {expanded ? (
    <ChevronUp size={18} aria-hidden="true" />
  ) : (
    <ChevronDown size={18} aria-hidden="true" />
  )}
</button>
        <button
          type="button"
          className="project-details-button"
          onClick={() => setExpanded((previous) => !previous)}
          aria-expanded={expanded}
          aria-controls={detailsId}
        >
          {expanded ? "Show Less" : "View Project Details"}

          {expanded ? (
            <ChevronUp size={18} aria-hidden="true" />
          ) : (
            <ChevronDown size={18} aria-hidden="true" />
          )}
        </button>

        {/* External Project Links */}

        {(project.github || project.demo) && (
          <div className="project-links">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                <GitBranch size={17} aria-hidden="true" />
                View Code
              </a>
            )}

            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                <ExternalLink size={17} aria-hidden="true" />
                Live Demo
              </a>
            )}
          </div>
        )}

      </div>
    </article>
  );
}
