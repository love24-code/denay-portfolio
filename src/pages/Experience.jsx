import { useState } from "react";
import { Link } from "react-router-dom";

import {
  BriefcaseBusiness,
  Building2,
  Calendar,
  Layers,
  ArrowRight,
  Download,
  Filter,
  Code2,
  Target,
  FlaskConical,
  GraduationCap,
  Brain,
} from "lucide-react";

import ExperienceCard from "../components/ExperienceCard";
import "../styles/experience.css";
import {
  experience,
  experienceCategories,
} from "../data/experience";

export default function Experience() {
  const [activeCategory, setActiveCategory] =
    useState("All Experience");

  // Filter professional experience by category.

  const filteredExperience = experience
  .filter(
    (position) =>
      activeCategory === "All Experience" ||
      position.category === activeCategory
  )
  .sort((a, b) => {
    const getSortMonth = (position) => {
      if (position.startMonth != null) {
        return position.startMonth;
      }

      const date = position.startDate.toLowerCase();

      if (date.includes("spring")) return 3;
      if (date.includes("summer")) return 6;
      if (date.includes("fall")) return 9;
      if (date.includes("winter")) return 12;

      return 0;
    };

    return (
      b.startYear - a.startYear ||
      getSortMonth(b) - getSortMonth(a)
    );
  });

  // Calculate professional statistics dynamically.

  const totalPositions = experience.length;

  const currentPositions = experience.filter(
    (position) => position.current
  ).length;

  const totalOrganizations = new Set(
    experience.map((position) => position.organization)
  ).size;

  const totalDisciplines = new Set(
    experience.map((position) => position.category)
  ).size;
// Extract and deduplicate professional technologies.

const professionalTechnologies = [
  ...new Set(
    experience.flatMap(
      (position) => position.technologies ?? []
    )
  ),
].sort((a, b) => a.localeCompare(b));

// Extract and deduplicate professional competencies.

const professionalSkills = [
  ...new Set(
    experience.flatMap(
      (position) => position.skills ?? []
    )
  ),
].sort((a, b) => a.localeCompare(b));

// Associate icons with professional disciplines.

const disciplineIcons = {
  "Research & Data Analytics": FlaskConical,
  "STEM Education & Leadership": GraduationCap,
  "Artificial Intelligence & Quality Assurance": Brain,
};

// Organize professional skills by discipline.

const skillGroups = experienceCategories
  .filter((category) => category !== "All Experience")
  .map((category) => {
    const positions = experience.filter(
      (position) => position.category === category
    );

    return {
      category,

      icon: disciplineIcons[category] || BriefcaseBusiness,

      skills: [
        ...new Set(
          positions.flatMap(
            (position) => position.skills ?? []
          )
        ),
      ].sort((a, b) => a.localeCompare(b)),
    };
  })
  .filter((group) => group.skills.length > 0);
  const statistics = [
    {
      label: "Professional Roles",
      value: totalPositions,
      icon: BriefcaseBusiness,
    },
    {
      label: "Current Positions",
      value: currentPositions,
      icon: Calendar,
    },
    {
      label: "Organizations",
      value: totalOrganizations,
      icon: Building2,
    },
    {
      label: "Professional Disciplines",
      value: totalDisciplines,
      icon: Layers,
    },
  ];

  return (
    <div className="experience-page">

      {/* Professional Experience Hero */}

      <section className="experience-hero section">
        <div className="container">
          <p className="eyebrow">
            Professional Journey
          </p>

          <h1>Professional Experience</h1>

          <div className="accent-line" />

          <h2 className="experience-hero-subtitle">
            Applying Technology, Research &amp; Leadership
          </h2>

          <p className="experience-hero-description">
            My professional journey reflects a commitment
            to interdisciplinary research, technological
            innovation, artificial intelligence, education,
            and community development.
          </p>

          <p className="experience-hero-description">
            Through my experiences in academic research,
            AI model evaluation, STEM education, and
            student mentorship, I have developed the ability
            to apply technical knowledge, analytical
            reasoning, and collaborative problem-solving
            to real-world challenges.
          </p>

          <div className="experience-hero-actions">
            <a
              href="#professional-journey"
              className="btn btn-primary"
            >
              Explore My Experience
              <ArrowRight size={18} aria-hidden="true" />
            </a>

            <a
              href="/documents/Denay_Stokely_Resume.pdf"
              download="Denay_Stokely_Resume.pdf"
              className="btn btn-secondary"
            >
              <Download size={18} aria-hidden="true" />
              Download Resume
            </a>
          </div>
        </div>
      </section>

      {/* Professional Statistics */}

      <section
        className="experience-statistics"
        aria-label="Professional experience statistics"
      >
        <div className="container">
          <div className="experience-stats-grid">
            {statistics.map((statistic) => {
              const Icon = statistic.icon;

              return (
                <div
                  className="experience-stat-card"
                  key={statistic.label}
                >
                  <Icon
                    size={28}
                    strokeWidth={1.7}
                    aria-hidden="true"
                  />

                  <span className="experience-stat-value">
                    {statistic.value}
                  </span>

                  <span className="experience-stat-label">
                    {statistic.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Professional Journey */}

      <section
        id="professional-journey"
        className="experience-journey section"
      >
        <div className="container">

          <p className="eyebrow">
            Career Development
          </p>

          <h2 className="section-title">
            My Professional Journey
          </h2>

          <div className="accent-line" />

          <p className="section-description">
            Explore my professional roles, responsibilities,
            technical contributions, accomplishments, and
            continued development across multiple disciplines.
          </p>

          {/* Experience Category Filters */}

          <div className="experience-filter-container">
            <div className="experience-filter-heading">
              <Filter size={19} aria-hidden="true" />
              <h3>Filter by Professional Discipline</h3>
            </div>

            <div
              className="experience-filter-buttons"
              role="group"
              aria-label="Filter professional experience"
            >
              {experienceCategories.map((category) => (
                <button
                  key={category}
                  type="button"
                  className={`experience-filter-button ${
                    activeCategory === category
                      ? "active"
                      : ""
                  }`}
                  onClick={() =>
                    setActiveCategory(category)
                  }
                  aria-pressed={
                    activeCategory === category
                  }
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Experience Results Count */}

          <div
            className="experience-results-count"
            role="status"
            aria-live="polite"
          >
            Showing {filteredExperience.length} of{" "}
            {totalPositions} professional experiences
          </div>

          {/* Professional Experience Timeline */}

          {filteredExperience.length > 0 ? (
            <ol
  className="experience-timeline"
  aria-label="Professional experience in reverse chronological order"
>
  {filteredExperience.map((position) => (
    <li
      className="experience-timeline-item"
      key={position.id}
    >
      <div
        className="experience-timeline-marker"
        aria-hidden="true"
      />

      <ExperienceCard experience={position} />
    </li>
  ))}
</ol>
          ) : (
            <div className="card experience-empty-state">
              <BriefcaseBusiness
                size={42}
                aria-hidden="true"
              />

              <h3>No Experiences Found</h3>

              <p>
                Select another professional discipline
                to explore my experience.
              </p>

              <button
                type="button"
                className="btn btn-primary"
                onClick={() =>
                  setActiveCategory("All Experience")
                }
              >
                View All Experience
              </button>
            </div>
          )}
        </div>
      </section>

{/* Technical Skills & Professional Competencies */}

<section className="experience-skills-section section">
  <div className="container">

    <p className="eyebrow">
      Professional Expertise
    </p>

    <h2 className="section-title">
      Technical Skills &amp; Professional Competencies
    </h2>

    <div className="accent-line" />

    <p className="section-description">
      My professional experiences have allowed me to
      develop a diverse set of technical, analytical,
      interpersonal, and leadership competencies across
      multiple disciplines.
    </p>

    {/* Skills Statistics */}

    <div className="experience-skills-summary">

      <div className="card experience-skill-stat">
        <Code2 size={30} aria-hidden="true" />

        <span className="experience-skill-stat-value">
          {professionalTechnologies.length}
        </span>

        <span className="experience-skill-stat-label">
          Technologies &amp; Tools
        </span>
      </div>

      <div className="card experience-skill-stat">
        <Target size={30} aria-hidden="true" />

        <span className="experience-skill-stat-value">
          {professionalSkills.length}
        </span>

        <span className="experience-skill-stat-label">
          Professional Competencies
        </span>
      </div>

      <div className="card experience-skill-stat">
        <Layers size={30} aria-hidden="true" />

        <span className="experience-skill-stat-value">
          {skillGroups.length}
        </span>

        <span className="experience-skill-stat-label">
          Areas of Expertise
        </span>
      </div>

    </div>

    {/* Consolidated Technologies */}

    <article className="card experience-technology-overview">

      <div className="experience-skill-heading">
        <Code2 size={25} aria-hidden="true" />

        <h3>Technologies &amp; Professional Tools</h3>
      </div>

      <p>
        Technologies, software, and digital tools utilized
        throughout my professional experiences.
      </p>

      <div className="experience-tags">
        {professionalTechnologies.map((technology) => (
          <span
            className="experience-technology-tag"
            key={technology}
          >
            {technology}
          </span>
        ))}
      </div>

    </article>

    {/* Competencies by Discipline */}

    <h3 className="experience-competencies-heading">
      Professional Competencies by Discipline
    </h3>

    <div className="experience-skill-groups">

      {skillGroups.map((group) => {
        const Icon = group.icon;

        return (
          <article
            className="card experience-skill-group"
            key={group.category}
          >

            <div className="experience-skill-group-header">

              <div className="experience-skill-group-icon">
                <Icon
                  size={26}
                  strokeWidth={1.7}
                  aria-hidden="true"
                />
              </div>

              <div>
                <h4>{group.category}</h4>

                <p>
                  {group.skills.length} competencies
                </p>
              </div>

            </div>

            <div className="experience-tags">
              {group.skills.map((skill) => (
                <span
                  className="experience-skill-tag"
                  key={skill}
                >
                  {skill}
                </span>
              ))}
            </div>

          </article>
        );
      })}

    </div>

    <p className="experience-skills-note">
      These competencies reflect skills developed through
      professional experience. Additional technical skills
      acquired through academic coursework, independent
      projects, and certifications are highlighted
      throughout my portfolio.
    </p>

  </div>
</section>
      <section className="experience-development section">
        <div className="container">
          <p className="eyebrow">
            Continuous Growth
          </p>

          <h2 className="section-title">
            Beyond Professional Experience
          </h2>

          <div className="accent-line" />

          <p className="section-description">
            My professional development extends beyond
            employment through independent projects,
            technical certifications, academic research,
            leadership, and continuous learning.
          </p>

          <div className="experience-development-grid">

            <article className="card experience-development-card">
              <h3>Technical Projects</h3>

              <p>
                Explore practical applications of software
                engineering, cybersecurity, artificial
                intelligence, and data analytics.
              </p>

              <Link
                to="/projects"
                className="experience-text-link"
              >
                Explore Projects
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </article>

            <article className="card experience-development-card">
              <h3>Professional Certifications</h3>

              <p>
                Discover my professional credentials,
                technical training, and commitment to
                continuous learning.
              </p>

              <Link
                to="/certifications"
                className="experience-text-link"
              >
                View Certifications
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </article>

            <article className="card experience-development-card">
              <h3>Leadership &amp; Involvement</h3>

              <p>
                Learn about my leadership responsibilities,
                community engagement, mentorship, and
                organizational involvement.
              </p>

              <Link
                to="/leadership"
                className="experience-text-link"
              >
                Explore Leadership
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </article>

          </div>
        </div>
      </section>

      {/* Professional Contact CTA */}

      <section className="experience-cta section">
        <div className="container">
          <div className="experience-cta-content">
            <p className="eyebrow">
              Professional Opportunities
            </p>

            <h2>Let's Build Something Meaningful</h2>

            <p>
              I am interested in opportunities that allow
              me to apply my interdisciplinary background,
              technical skills, research experience, and
              leadership abilities to meaningful challenges.
            </p>

            <div className="experience-cta-actions">
              <Link
                to="/contact"
                className="btn btn-primary"
              >
                Get in Touch
                <ArrowRight size={18} aria-hidden="true" />
              </Link>

              <a
                href="/documents/Denay_Stokely_Resume.pdf"
                download="Denay_Stokely_Resume.pdf"
                className="btn btn-secondary"
              >
                <Download size={18} aria-hidden="true" />
                Download Resume
              </a>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}