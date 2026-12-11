import { useState } from "react";
import { Link } from "react-router-dom";

import {
  Code2,
  ShieldCheck,
  Brain,
  Database,
  Calculator,
  Landmark,
  Network,
  ChartNoAxesCombined,
  GraduationCap,
  BookOpen,
  Library,
  Layers,
  Building2,
  Target,
  Search,
  Filter,
  X,
  CheckCircle,
  ChevronDown,
  ChevronUp,
  ArrowRight,
  FlaskConical,
  Info,
} from "lucide-react";

import {
  education,
  academicCoursework,
  courseworkCategories,
  academicLevels,
  academicCourses,
  academicCompetencies,
  academicFocusAreas,
} from "../data/education";


// ========================================
// COURSEWORK ICON MAPPING
// ========================================

const courseworkIcons = {
  code: Code2,
  shield: ShieldCheck,
  brain: Brain,
  database: Database,
  calculator: Calculator,
  landmark: Landmark,
  network: Network,
  chart: ChartNoAxesCombined,
};


// ========================================
// COURSEWORK STATISTICS CARD
// ========================================

function CourseworkStatCard({
  icon: Icon,
  value,
  label,
}) {
  return (
    <div className="coursework-stat-card">

      <Icon
        size={26}
        aria-hidden="true"
      />

      <span className="coursework-stat-value">
        {value}
      </span>

      <span className="coursework-stat-label">
        {label}
      </span>

    </div>
  );
}


// ========================================
// REUSABLE COURSEWORK LIST
// ========================================

function CourseworkList({
  title,
  icon: Icon,
  items = [],
}) {
  if (items.length === 0) {
    return null;
  }

  return (
    <section className="coursework-detail-section">

      <h4>
        <Icon
          size={18}
          aria-hidden="true"
        />

        {title}
      </h4>

      <ul className="coursework-detail-list">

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
// REUSABLE COURSEWORK CARD
// ========================================

function CourseworkCard({ coursework }) {

  const [expanded, setExpanded] =
    useState(false);

  const Icon =
    courseworkIcons[coursework.icon] ||
    BookOpen;

  const institution = education.find(
    (item) =>
      item.id === coursework.institutionId
  );

  const isPlanned =
    coursework.status === "Planned";

  const courses =
    coursework.courses || [];

  const topics =
    coursework.topics || [];

  const competencies =
    coursework.competencies || [];

  const titleId =
    `coursework-title-${coursework.id}`;

  const detailsId =
    `coursework-details-${coursework.id}`;


  return (
    <article
      className={[
        "card",
        "coursework-card",
        isPlanned
          ? "coursework-card-planned"
          : "coursework-card-undergraduate",
        expanded
          ? "coursework-card-expanded"
          : "",
      ]
        .filter(Boolean)
        .join(" ")}
      aria-labelledby={titleId}
    >

      {/* COURSEWORK HEADER */}

      <div className="coursework-card-header">

        <div className="coursework-card-icon">

          <Icon
            size={28}
            aria-hidden="true"
          />

        </div>

        <div className="coursework-header-content">

          <span className="coursework-category">
            {coursework.category}
          </span>

          <h3 id={titleId}>
            {coursework.title}
          </h3>

        </div>

      </div>


      {/* ACADEMIC LEVEL AND STATUS */}

      <div className="coursework-meta">

        <span className="coursework-level">

          <GraduationCap
            size={15}
            aria-hidden="true"
          />

          {coursework.level}

        </span>

        <span
          className={`coursework-status ${
            isPlanned
              ? "coursework-status-planned"
              : "coursework-status-undergraduate"
          }`}
        >
          {coursework.status}
        </span>

      </div>


      {/* ASSOCIATED UNIVERSITY */}

      {institution && (

        <div className="coursework-institution">

          <Building2
            size={16}
            aria-hidden="true"
          />

          <span>
            {institution.institution}
          </span>

        </div>

      )}


      {/* COURSEWORK DESCRIPTION */}

      <p className="coursework-description">
        {coursework.description}
      </p>


      {/* COURSEWORK SUMMARY */}

      <div className="coursework-card-summary">

        <div>

          <BookOpen
            size={17}
            aria-hidden="true"
          />

          <strong>
            {courses.length}
          </strong>

          <span>
            Listed Courses
          </span>

        </div>

        <div>

          <Layers
            size={17}
            aria-hidden="true"
          />

          <strong>
            {topics.length}
          </strong>

          <span>
            Listed Topics
          </span>

        </div>

        <div>

          <Target
            size={17}
            aria-hidden="true"
          />

          <strong>
            {competencies.length}
          </strong>

          <span>
            Competencies
          </span>

        </div>

      </div>


      {/* COURSE PREVIEW */}

      {courses.length > 0 && (

        <div className="coursework-preview">

          <h4>

            <Library
              size={17}
              aria-hidden="true"
            />

            {isPlanned
              ? "Planned Modules"
              : "Relevant Coursework"}

          </h4>

          <div className="education-tags">

            {courses.slice(0, 3).map(
              (course) => (

                <span
                  key={course}
                  className="coursework-course-tag"
                >
                  {course}
                </span>

              )
            )}

            {!expanded && courses.length > 3 && (

              <span className="education-more-tag">
                +{courses.length - 3} more
              </span>

            )}

          </div>

        </div>

      )}


      {/* COMPETENCY PREVIEW */}

      {competencies.length > 0 && (

        <div className="coursework-competencies">

          <h4>

            <Target
              size={17}
              aria-hidden="true"
            />

            {isPlanned
              ? "Anticipated Competencies"
              : "Academic Competencies"}

          </h4>

          <div className="education-tags">

            {competencies.slice(0, 4).map(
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
              competencies.length > 4 && (

                <span className="education-more-tag">
                  +{competencies.length - 4} more
                </span>

              )}

          </div>

        </div>

      )}


      {/* EXPANDABLE COURSEWORK DETAILS */}

      <div
        id={detailsId}
        className="coursework-expanded-details"
        role="region"
        aria-labelledby={titleId}
        hidden={!expanded}
      >

        <CourseworkList
          title="Additional Coursework"
          icon={BookOpen}
          items={courses.slice(3)}
        />

        <CourseworkList
          title="Academic Topics"
          icon={Layers}
          items={topics}
        />

        {competencies.length > 4 && (

          <section className="coursework-detail-section">

            <h4>

              <Target
                size={18}
                aria-hidden="true"
              />

              {isPlanned
                ? "Additional Anticipated Competencies"
                : "Additional Competencies"}

            </h4>

            <div className="education-tags">

              {competencies.slice(4).map(
                (competency) => (

                  <span
                    key={competency}
                    className="education-competency-tag"
                  >
                    {competency}
                  </span>

                )
              )}

            </div>

          </section>

        )}

        {isPlanned && (

          <div className="coursework-planned-note">

            <Info
              size={18}
              aria-hidden="true"
            />

            <p>
              This module represents planned
              master's-level coursework during
              international study. Final
              enrollment and completion are
              subject to confirmation.
            </p>

          </div>

        )}

      </div>


      {/* EXPANSION BUTTON */}

      {(courses.length > 3 ||
        topics.length > 0 ||
        competencies.length > 4 ||
        isPlanned) && (

        <button
          type="button"
          className={`coursework-details-button ${
            expanded ? "expanded" : ""
          }`}
          onClick={() =>
            setExpanded(
              (previous) => !previous
            )
          }
          aria-expanded={expanded}
          aria-controls={detailsId}
        >

          <span>

            {expanded
              ? "Hide Coursework Details"
              : "View Coursework Details"}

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

      )}

    </article>
  );
}


// ========================================
// MAIN ACADEMIC COURSEWORK COMPONENT
// ========================================

export default function AcademicCoursework() {

  // FILTER STATE

  const [search, setSearch] =
    useState("");

  const [category, setCategory] =
    useState("All Coursework");

  const [level, setLevel] =
    useState("All Academic Levels");


  // ========================================
  // DYNAMIC COURSEWORK STATISTICS
  // ========================================

  const undergraduateGroups =
    academicCoursework.filter(
      (item) =>
        item.level === "Undergraduate"
    );

  const plannedGroups =
    academicCoursework.filter(
      (item) =>
        item.status === "Planned"
    );

  const plannedModules =
    plannedGroups.flatMap(
      (item) => item.courses || []
    );

  const totalTopics = new Set(
    academicCoursework.flatMap(
      (item) => item.topics || []
    )
  ).size;

  const courseworkStats = [

    {
      icon: Library,
      value: academicCoursework.length,
      label: "Coursework Groups",
    },

    {
      icon: GraduationCap,
      value: undergraduateGroups.length,
      label: "Undergraduate Groups",
    },

    {
      icon: Brain,
      value: plannedModules.length,
      label: "Planned Advanced Modules",
    },

    {
      icon: BookOpen,
      value: academicCourses.length,
      label: "Listed Academic Courses",
    },

    {
      icon: Layers,
      value: totalTopics,
      label: "Listed Academic Topics",
    },

    {
      icon: Target,
      value: academicCompetencies.length,
      label: "Academic Competency Areas",
    },

  ];


  // ========================================
  // SEARCH AND FILTERING
  // ========================================

  const normalizedSearch =
    search.trim().toLowerCase();

  const filteredCoursework =
    academicCoursework.filter((item) => {

      const institution = education.find(
        (school) =>
          school.id === item.institutionId
      );

      const matchesCategory =
        category === "All Coursework" ||
        item.category === category;

      const matchesLevel =
        level === "All Academic Levels" ||
        item.level === level;

      const searchableContent = [

        item.title,
        item.category,
        item.level,
        item.status,
        item.description,
        institution?.institution,
        institution?.abbreviation,

        ...(item.courses || []),
        ...(item.topics || []),
        ...(item.competencies || []),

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
        matchesLevel &&
        matchesSearch
      );

    });


  // ========================================
  // SEPARATE EXISTING AND PLANNED COMPETENCIES
  // ========================================

  const plannedCompetencies = [
    ...new Set([

      ...plannedGroups.flatMap(
        (item) => item.competencies || []
      ),

      ...education
        .filter(
          (item) =>
            item.status === "Planned"
        )
        .flatMap(
          (item) => item.competencies || []
        ),

    ]),
  ].sort();

  const existingCompetencies = new Set([

    ...undergraduateGroups.flatMap(
      (item) => item.competencies || []
    ),

    ...education
      .filter(
        (item) =>
          item.status !== "Planned"
      )
      .flatMap(
        (item) => item.competencies || []
      ),

  ]);

  const anticipatedOnlyCompetencies =
    plannedCompetencies.filter(
      (item) =>
        !existingCompetencies.has(item)
    );

  const consolidatedCompetencies =
    academicCompetencies.filter(
      (item) =>
        !anticipatedOnlyCompetencies.includes(
          item
        )
    );


  // ========================================
  // RESET FILTERS
  // ========================================

  const filtersActive =
    search.length > 0 ||
    category !== "All Coursework" ||
    level !== "All Academic Levels";

  function resetFilters() {

    setSearch("");
    setCategory("All Coursework");
    setLevel("All Academic Levels");

  }


  return (
    <section
      id="academic-coursework"
      className="academic-coursework-section section"
    >

      <div className="container">

        {/* SECTION INTRODUCTION */}

        <p className="eyebrow">
          Technical Knowledge &
          Academic Development
        </p>

        <h2 className="section-title">
          Academic Coursework & Competencies
        </h2>

        <div className="accent-line" />

        <p className="section-description">
          My coursework combines foundational
          computing, cybersecurity, artificial
          intelligence, mathematical reasoning,
          data analysis, and interdisciplinary
          research, alongside planned advanced
          international academic study.
        </p>


        {/* COURSEWORK STATISTICS */}

        <div className="coursework-stats-grid">

          {courseworkStats.map((stat) => (

            <CourseworkStatCard
              key={stat.label}
              icon={stat.icon}
              value={stat.value}
              label={stat.label}
            />

          ))}

        </div>


        {/* COURSEWORK FILTERS */}

        <div className="card coursework-filter-container">

          <div className="coursework-filter-heading">

            <div>

              <Filter
                size={20}
                aria-hidden="true"
              />

              <h3>
                Filter Academic Coursework
              </h3>

            </div>

            {filtersActive && (

              <button
                type="button"
                className="coursework-reset-button"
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

          <div className="coursework-search-group">

            <label htmlFor="coursework-search">
              Search Coursework
            </label>

            <div className="coursework-search-input">

              <Search
                size={19}
                aria-hidden="true"
              />

              <input
                id="coursework-search"
                type="search"
                placeholder="Search courses, topics, competencies..."
                value={search}
                onChange={(event) =>
                  setSearch(event.target.value)
                }
              />

            </div>

          </div>


          {/* CATEGORY AND LEVEL FILTERS */}

          <div className="coursework-filter-grid">

            <div className="coursework-filter-group">

              <label htmlFor="coursework-category">
                Coursework Category
              </label>

              <select
                id="coursework-category"
                value={category}
                onChange={(event) =>
                  setCategory(event.target.value)
                }
              >

                {courseworkCategories.map(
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

            <div className="coursework-filter-group">

              <label htmlFor="coursework-level">
                Academic Level
              </label>

              <select
                id="coursework-level"
                value={level}
                onChange={(event) =>
                  setLevel(event.target.value)
                }
              >

                {academicLevels.map(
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

        </div>


        {/* SEARCH RESULTS */}

        <div
          className="coursework-results-count"
          role="status"
          aria-live="polite"
        >

          Showing{" "}

          <strong>
            {filteredCoursework.length}
          </strong>

          {" "}of{" "}

          <strong>
            {academicCoursework.length}
          </strong>

          {" "}coursework groups

        </div>


        {/* COURSEWORK CARD COLLECTION */}

        {filteredCoursework.length > 0 ? (

          <div className="coursework-card-grid">

            {filteredCoursework.map(
              (item) => (

                <CourseworkCard
                  key={item.id}
                  coursework={item}
                />

              )
            )}

          </div>

        ) : (

          <div className="card coursework-empty-state">

            <Search
              size={40}
              aria-hidden="true"
            />

            <h3>
              No Coursework Found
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


        {/* ========================================
            CONSOLIDATED ACADEMIC COMPETENCIES
        ======================================== */}

        <div className="coursework-competency-heading">

          <p className="eyebrow">
            Academic Knowledge & Technical Development
          </p>

          <h3>
            Consolidated Academic Competencies
          </h3>

          <p>
            Academic knowledge developed through
            university coursework, interdisciplinary
            education, research, and academic
            enrichment experiences.
          </p>

        </div>


        {/* EXISTING COMPETENCIES */}

        <article className="card coursework-competency-panel">

          <div className="coursework-panel-heading">

            <Target
              size={28}
              aria-hidden="true"
            />

            <div>

              <h3>
                Academic Competency Areas
              </h3>

              <p>
                {consolidatedCompetencies.length}
                {" "}distinct competency areas
              </p>

            </div>

          </div>

          <div className="coursework-consolidated-tags">

            {consolidatedCompetencies.map(
              (item) => (

                <span
                  key={item}
                  className="education-competency-tag"
                >
                  {item}
                </span>

              )
            )}

          </div>

        </article>


        {/* PLANNED COMPETENCIES */}

        {anticipatedOnlyCompetencies.length > 0 && (

          <article className="card coursework-anticipated-panel">

            <div className="coursework-panel-heading">

              <Brain
                size={28}
                aria-hidden="true"
              />

              <div>

                <h3>
                  Anticipated Advanced Competencies
                </h3>

                <p>
                  Planned academic development
                  through international study.
                </p>

              </div>

            </div>

            <div className="coursework-consolidated-tags">

              {anticipatedOnlyCompetencies.map(
                (item) => (

                  <span
                    key={item}
                    className="coursework-anticipated-tag"
                  >
                    {item}
                  </span>

                )
              )}

            </div>

          </article>

        )}


        {/* ACADEMIC FOCUS AREAS */}

        <article className="card coursework-focus-panel">

          <div className="coursework-panel-heading">

            <Layers
              size={28}
              aria-hidden="true"
            />

            <div>

              <h3>
                Consolidated Academic Focus Areas
              </h3>

              <p>
                {academicFocusAreas.length}
                {" "}interdisciplinary focus areas
              </p>

            </div>

          </div>

          <div className="coursework-consolidated-tags">

            {academicFocusAreas.map(
              (item) => (

                <span
                  key={item}
                  className="education-focus-tag"
                >
                  {item}
                </span>

              )
            )}

          </div>

        </article>


        {/* ACADEMIC ACCURACY NOTE */}

        <div className="coursework-accuracy-note">

          <Info
            size={20}
            aria-hidden="true"
          />

          <p>
            This coursework collection represents
            selected academic experiences and
            subject areas rather than a complete
            academic transcript. Competency areas
            describe academic exposure and
            development, not independently measured
            proficiency. Planned coursework is
            identified separately.
          </p>

        </div>


        {/* ========================================
            ACADEMIC APPLICATION
        ======================================== */}

        <div className="coursework-application">

          <div className="coursework-application-icon">

            <FlaskConical
              size={38}
              aria-hidden="true"
            />

          </div>

          <div className="coursework-application-content">

            <p className="eyebrow">
              From Academic Theory to Practical Application
            </p>

            <h3>
              Applying Academic Knowledge
            </h3>

            <p>
              My academic coursework provides
              the theoretical and technical
              foundation for software engineering,
              cybersecurity investigations,
              machine learning projects,
              database development, and
              interdisciplinary research.
            </p>

            <p>
              Through technical projects and
              research experiences, I apply
              classroom concepts to practical
              computational problems while
              continuing to develop my
              technical capabilities.
            </p>

            <div className="coursework-application-actions">

              <Link
                to="/projects"
                className="btn btn-primary"
              >

                Explore Technical Projects

                <ArrowRight
                  size={18}
                  aria-hidden="true"
                />

              </Link>

              <Link
                to="/research"
                className="btn btn-secondary"
              >

                Explore Research

              </Link>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}