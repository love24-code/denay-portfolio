import { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/Education.css";


import {
  GraduationCap,
  Building2,
  BookOpen,
  Layers,
  Globe,
  Atom,
  Brain,
  Code2,
  Calculator,
  Landmark,
  Search,
  Filter,
  X,
  Star,
  ArrowRight,
  Download,
  FlaskConical,
  BriefcaseBusiness,
  Award,
  Target,
} from "lucide-react";

import EducationCard from "../components/EducationCard";
import AcademicCoursework from "../components/AcademicCoursework";
import AcademicEnrichment from "../components/AcademicEnrichment";
import AcademicAspirations from "../components/AcademicAspirations";

import {
  education,
  educationCategories,
  academicDisciplines,
  academicCoursework,
  academicEnrichment,
} from "../data/education";


// ========================================
// ACADEMIC DISCIPLINE ICONS
// ========================================

const disciplineIcons = {
  code: Code2,
  calculator: Calculator,
  landmark: Landmark,
};


// ========================================
// EDUCATION STATUS OPTIONS
// ========================================

const educationStatuses = [
  "All Academic Statuses",
  ...new Set(
    education.map((item) => item.status)
  ),
];


// ========================================
// REUSABLE STATISTICS CARD
// ========================================

function EducationStatCard({
  icon: Icon,
  value,
  label,
}) {
  return (
    <div className="education-stat-card">

      <Icon
        size={28}
        aria-hidden="true"
      />

      <span className="education-stat-value">
        {value}
      </span>

      <span className="education-stat-label">
        {label}
      </span>

    </div>
  );
}


// ========================================
// ACADEMIC DISCIPLINE CARD
// ========================================

function AcademicDisciplineCard({
  discipline,
}) {
  const Icon =
    disciplineIcons[discipline.icon] ||
    BookOpen;

  return (
    <article className="card education-discipline-card">

      <div className="education-discipline-header">

        <div className="education-discipline-icon">
          <Icon
            size={28}
            aria-hidden="true"
          />
        </div>

        <div>

          <span className="education-discipline-qualification">
            {discipline.qualification}
          </span>

          <h3>
            {discipline.title}
          </h3>

        </div>

      </div>

      <p className="education-discipline-description">
        {discipline.description}
      </p>

      <div className="education-discipline-focus">

        <h4>
          <Target
            size={17}
            aria-hidden="true"
          />

          Academic Focus Areas
        </h4>

        <div className="education-tags">

          {discipline.focusAreas.map(
            (area) => (
              <span
                key={area}
                className="education-focus-tag"
              >
                {area}
              </span>
            )
          )}

        </div>

      </div>

    </article>
  );
}


// ========================================
// MAIN EDUCATION PAGE
// ========================================

export default function Education() {

  // ========================================
  // FILTER STATE
  // ========================================

  const [category, setCategory] =
    useState("All Education");

  const [status, setStatus] =
    useState("All Academic Statuses");

  const [search, setSearch] =
    useState("");

  const [featuredOnly, setFeaturedOnly] =
    useState(false);


  // ========================================
  // DYNAMIC ACADEMIC STATISTICS
  // ========================================

  const totalInstitutions =
    education.length;

  const totalMajors =
    education.flatMap(
      (item) => item.majors
    ).length;

  const totalMinors =
    education.flatMap(
      (item) => item.minors
    ).length;

  const totalDisciplines =
    academicDisciplines.length;

  const plannedAdvancedModules =
    academicCoursework
      .filter(
        (item) =>
          item.level === "Master's Level" &&
          item.status === "Planned"
      )
      .flatMap(
        (item) => item.courses
      ).length;

  const totalEnrichmentPrograms =
    academicEnrichment.length;

  const currentInstitutions =
    education.filter(
      (item) =>
        item.status === "In Progress"
    ).length;

  const plannedInstitutions =
    education.filter(
      (item) =>
        item.status === "Planned"
    ).length;

  const featuredInstitutions =
    education.filter(
      (item) => item.featured
    ).length;


  // ========================================
  // STATISTICS CONFIGURATION
  // ========================================

  const educationStats = [
    {
      icon: Building2,
      value: totalInstitutions,
      label: "Academic Institutions",
    },

    {
      icon: GraduationCap,
      value: totalMajors,
      label: "Academic Major",
    },

    {
      icon: BookOpen,
      value: totalMinors,
      label: "Academic Minors",
    },

    {
      icon: Layers,
      value: totalDisciplines,
      label: "Academic Disciplines",
    },

    {
      icon: Brain,
      value: plannedAdvancedModules,
      label: "Planned Master's-Level Modules",
    },

    {
      icon: Atom,
      value: totalEnrichmentPrograms,
      label: "Academic Enrichment Programs",
    },
  ];


  // ========================================
  // SEARCH AND FILTERING
  // ========================================

  const normalizedSearch =
    search.trim().toLowerCase();

  const filteredEducation = education
    .filter((item) => {

      const matchesCategory =
        category === "All Education" ||
        item.type === category;

      const matchesStatus =
        status === "All Academic Statuses" ||
        item.status === status;

      const matchesFeatured =
        !featuredOnly ||
        item.featured;

      const searchableContent = [
        item.institution,
        item.abbreviation,
        item.location,
        item.type,
        item.degree,
        item.field,
        item.status,
        item.startDate,
        item.endDate,
        item.expectedGraduation,
        item.description,
        ...(item.majors || []),
        ...(item.minors || []),
        ...(item.concentrations || []),
        ...(item.academicHighlights || []),
        ...(item.competencies || []),
        ...(item.researchAreas || []),

        ...academicCoursework
          .filter(
            (coursework) =>
              coursework.institutionId === item.id
          )
          .flatMap(
            (coursework) => [
              coursework.title,
              coursework.category,
              coursework.level,
              coursework.description,
              ...(coursework.courses || []),
              ...(coursework.topics || []),
              ...(coursework.competencies || []),
            ]
          ),
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      const matchesSearch =
        !normalizedSearch ||
        searchableContent.includes(
          normalizedSearch
        );

      return (
        matchesCategory &&
        matchesStatus &&
        matchesFeatured &&
        matchesSearch
      );
    })

    .sort(
      (a, b) =>
        Number(b.featured) -
        Number(a.featured)
    );


  // ========================================
  // FILTER RESET
  // ========================================

  const filtersActive =
    category !== "All Education" ||
    status !== "All Academic Statuses" ||
    search.length > 0 ||
    featuredOnly;

  function resetFilters() {
    setCategory("All Education");
    setStatus("All Academic Statuses");
    setSearch("");
    setFeaturedOnly(false);
  }


  return (
    <main className="education-page">

      {/* ========================================
          EDUCATION HERO
      ======================================== */}

      <section className="education-hero section">

        <div className="container">

          <p className="eyebrow">
            Academic Development & Global Learning
          </p>

          <h1>
            Education & Academic Background
          </h1>

          <div className="accent-line" />

          <h2 className="education-hero-subtitle">
            An Interdisciplinary Foundation
            for Research and Innovation
          </h2>

          <p className="education-hero-description">
            My academic journey combines computer
            science, mathematics, and political
            science to develop a multidisciplinary
            understanding of technology,
            quantitative reasoning, research,
            and the broader societal implications
            of computational systems.
          </p>

          <p className="education-hero-description">
            Through undergraduate education,
            technical coursework, research,
            academic enrichment, and planned
            international study, I continue to
            develop the knowledge and perspectives
            necessary to address complex
            technological and interdisciplinary
            challenges.
          </p>

          <div className="education-hero-actions">

            <a
              href="#education-collection"
              className="btn btn-primary"
            >
              Explore My Education

              <ArrowRight
                size={18}
                aria-hidden="true"
              />
            </a>

            <a
              href="/documents/Denay_Stokely_Resume.pdf"
              download="Denay_Stokely_Resume.pdf"
              className="btn btn-resume"
            >

              <Download
                size={18}
                aria-hidden="true"
              />

              Download Resume

            </a>

          </div>

        </div>

      </section>


      {/* ========================================
          ACADEMIC STATISTICS
      ======================================== */}

      <section
        className="education-statistics"
        aria-label="Academic background statistics"
      >

        <div className="container">

          <div className="education-stats-grid">

            {educationStats.map((stat) => (

              <EducationStatCard
                key={stat.label}
                icon={stat.icon}
                value={stat.value}
                label={stat.label}
              />

            ))}

          </div>

        </div>

      </section>


      {/* ========================================
          EDUCATION COLLECTION
      ======================================== */}

      <section
        id="education-collection"
        className="education-collection section"
      >

        <div className="container">

          <p className="eyebrow">
            Academic Qualifications &
            International Study
          </p>

          <h2 className="section-title">
            My Academic Journey
          </h2>

          <div className="accent-line" />

          <p className="section-description">
            Explore my undergraduate academic
            background and planned international
            education, including academic
            qualifications, areas of study,
            research interests, and opportunities
            for advanced learning.
          </p>


          {/* COLLECTION SUMMARY */}

          <div className="education-collection-summary">

            <span>
              <strong>{totalInstitutions}</strong>
              {" "}Institutions
            </span>

            <span>
              <strong>{currentInstitutions}</strong>
              {" "}In Progress
            </span>

            <span>
              <strong>{plannedInstitutions}</strong>
              {" "}Planned
            </span>

            <span>
              <strong>{featuredInstitutions}</strong>
              {" "}Featured
            </span>

          </div>


          {/* SEARCH AND FILTERS */}

          <div className="card education-filter-container">

            <div className="education-filter-heading">

              <div>

                <Filter
                  size={20}
                  aria-hidden="true"
                />

                <h3>
                  Filter Academic Institutions
                </h3>

              </div>

              {filtersActive && (

                <button
                  type="button"
                  className="education-reset-button"
                  onClick={resetFilters}
                >

                  <X
                    size={16}
                    aria-hidden="true"
                  />

                  Reset Filters

                </button>

              )}

            </div>


            {/* SEARCH */}

            <div className="education-search-group">

              <label htmlFor="education-search">
                Search Education
              </label>

              <div className="education-search-input">

                <Search
                  size={19}
                  aria-hidden="true"
                />

                <input
                  id="education-search"
                  type="search"
                  placeholder="Search institutions, degrees, coursework..."
                  value={search}
                  onChange={(event) =>
                    setSearch(event.target.value)
                  }
                />

              </div>

            </div>


            {/* DROPDOWN FILTERS */}

            <div className="education-filter-grid">

              <div className="education-filter-group">

                <label htmlFor="education-category">
                  Education Type
                </label>

                <select
                  id="education-category"
                  value={category}
                  onChange={(event) =>
                    setCategory(event.target.value)
                  }
                >

                  {educationCategories.map(
                    (item) => (

                      <option
                        key={item}
                        value={item}
                      >
                        {item}
                      </option>

                    )
                  )}

                </select>

              </div>

              <div className="education-filter-group">

                <label htmlFor="education-status">
                  Academic Status
                </label>

                <select
                  id="education-status"
                  value={status}
                  onChange={(event) =>
                    setStatus(event.target.value)
                  }
                >

                  {educationStatuses.map(
                    (item) => (

                      <option
                        key={item}
                        value={item}
                      >
                        {item}
                      </option>

                    )
                  )}

                </select>

              </div>

            </div>


            {/* FEATURED FILTER */}

            <label className="education-featured-filter">

              <input
                type="checkbox"
                checked={featuredOnly}
                onChange={(event) =>
                  setFeaturedOnly(
                    event.target.checked
                  )
                }
              />

              <Star
                size={17}
                aria-hidden="true"
              />

              Featured Education Only

            </label>

          </div>


          {/* SEARCH RESULTS COUNT */}

          <div
            className="education-results-count"
            role="status"
            aria-live="polite"
          >

            Showing{" "}

            <strong>
              {filteredEducation.length}
            </strong>

            {" "}of{" "}

            <strong>
              {totalInstitutions}
            </strong>

            {" "}academic institutions

          </div>


          {/* EDUCATION CARDS */}

          {filteredEducation.length > 0 ? (

            <div className="education-card-grid">

              {filteredEducation.map(
                (item) => (

                  <EducationCard
                    key={item.id}
                    education={item}
                  />

                )
              )}

            </div>

          ) : (

            <div className="card education-empty-state">

              <Search
                size={42}
                aria-hidden="true"
              />

              <h3>
                No Academic Institutions Found
              </h3>

              <p>
                Try changing your search terms
                or resetting the selected filters.
              </p>

              <button
                type="button"
                className="btn btn-primary"
                onClick={resetFilters}
              >
                Reset Filters
              </button>

            </div>

          )}

        </div>

      </section>


      {/* ========================================
          ACADEMIC DISCIPLINES
      ======================================== */}

      <section
        id="academic-disciplines"
        className="education-disciplines section"
      >

        <div className="container">

          <p className="eyebrow">
            Interdisciplinary Academic Foundation
          </p>

          <h2 className="section-title">
            Academic Disciplines
          </h2>

          <div className="accent-line" />

          <p className="section-description">
            My academic background integrates
            technical computing, mathematical
            reasoning, and political science,
            providing complementary perspectives
            for research, problem-solving,
            and professional development.
          </p>

          <div className="education-disciplines-grid">

            {academicDisciplines.map(
              (discipline) => (

                <AcademicDisciplineCard
                  key={discipline.id}
                  discipline={discipline}
                />

              )
            )}

          </div>

        </div>

      </section>


      {/* ========================================
          ACADEMIC COURSEWORK & COMPETENCIES
      ======================================== */}
<AcademicCoursework />


{/* ========================================
    INTERNATIONAL EDUCATION &
    ACADEMIC ENRICHMENT
======================================== */}

<AcademicEnrichment />

      {/* AcademicEnrichment component will
          be integrated in Step 13.5. */}


      {/* ========================================
    GRADUATE ASPIRATIONS &
    INTERDISCIPLINARY EDUCATION
======================================== */}

<AcademicAspirations />


      {/* ========================================
          EDUCATION & PROFESSIONAL CONNECTIONS
      ======================================== */}

      <section className="education-connections section">

        <div className="container">

          <p className="eyebrow">
            Academic & Professional Integration
          </p>

          <h2 className="section-title">
            Connecting Education with
            Professional Growth
          </h2>

          <div className="accent-line" />

          <p className="section-description">
            Academic knowledge provides the
            foundation for my technical projects,
            research activities, professional
            experience, and continued development.
          </p>

          <div className="education-connections-grid">


            {/* RESEARCH */}

            <article className="card education-connection-card">

              <FlaskConical
                size={32}
                aria-hidden="true"
              />

              <h3>
                Research & Innovation
              </h3>

              <p>
                Applying computational,
                mathematical, and interdisciplinary
                knowledge to research involving
                data analysis, cybersecurity,
                and emerging technologies.
              </p>

              <Link
                to="/research"
                className="education-text-link"
              >

                Explore My Research

                <ArrowRight
                  size={17}
                  aria-hidden="true"
                />

              </Link>

            </article>


            {/* TECHNICAL PROJECTS */}

            <article className="card education-connection-card">

              <Code2
                size={32}
                aria-hidden="true"
              />

              <h3>
                Technical Projects
              </h3>

              <p>
                Translating academic concepts into
                practical software applications,
                machine learning models,
                cybersecurity exercises,
                and analytical solutions.
              </p>

              <Link
                to="/projects"
                className="education-text-link"
              >

                Explore My Projects

                <ArrowRight
                  size={17}
                  aria-hidden="true"
                />

              </Link>

            </article>


            {/* PROFESSIONAL EXPERIENCE */}

            <article className="card education-connection-card">

              <BriefcaseBusiness
                size={32}
                aria-hidden="true"
              />

              <h3>
                Professional Experience
              </h3>

              <p>
                Connecting academic development
                with professional responsibilities,
                research experience, technical
                collaboration, and applied
                problem-solving.
              </p>

              <Link
                to="/experience"
                className="education-text-link"
              >

                Explore My Experience

                <ArrowRight
                  size={17}
                  aria-hidden="true"
                />

              </Link>

            </article>


            {/* CERTIFICATIONS */}

            <article className="card education-connection-card">

              <Award
                size={32}
                aria-hidden="true"
              />

              <h3>
                Professional Development
              </h3>

              <p>
                Complementing formal education
                through professional certifications,
                technical training, and continuous
                learning opportunities.
              </p>

              <Link
                to="/certifications"
                className="education-text-link"
              >

                Explore My Certifications

                <ArrowRight
                  size={17}
                  aria-hidden="true"
                />

              </Link>

            </article>

          </div>

        </div>

      </section>


      {/* ========================================
          EDUCATION CALL TO ACTION
      ======================================== */}

      <section className="education-cta section">

        <div className="container">

          <div className="education-cta-content">

            <Globe
              size={42}
              aria-hidden="true"
            />

            <p className="eyebrow">
              Continuous Learning &
              Interdisciplinary Development
            </p>

            <h2>
              Building Knowledge.
              Expanding Perspectives.
            </h2>

            <p>
              I am committed to continued
              academic development, international
              learning, interdisciplinary research,
              and the application of technology
              to meaningful challenges.
            </p>

            <div className="education-cta-actions">

              <Link
                to="/contact"
                className="btn btn-primary"
              >

                Connect With Me

                <ArrowRight
                  size={18}
                  aria-hidden="true"
                />

              </Link>

              <Link
                to="/about"
                className="btn btn-secondary"
              >
                Learn More About Me
              </Link>

            </div>

          </div>

        </div>

      </section>

    </main>
  );
}