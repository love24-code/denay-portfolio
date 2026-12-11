import { useState, useMemo } from "react";
import { Link } from "react-router-dom";

import {
  ArrowRight,
  Code2,
  Layers,
  Star,
  CheckCircle,
  GitBranch,
  Search,
  SlidersHorizontal,
  X,
  FolderOpen,
} from "lucide-react";

import ProjectCard from "../components/ProjectCard";

import {
  projects,
  projectCategories,
} from "../data/projects";

import "../styles/projects.css";

export default function Projects() {
const [selectedCategory, setSelectedCategory] =
  useState("All Projects");

const [searchQuery, setSearchQuery] =
  useState("");

const [selectedStatus, setSelectedStatus] =
  useState("All Statuses");

const [sortBy, setSortBy] =
  useState("featured");

  // Calculate project statistics automatically.

  const totalProjects = projects.length;

  const featuredProjects = projects.filter(
    (project) => project.featured
  ).length;

  const completedProjects = projects.filter(
    (project) => project.status === "Completed"
  ).length;

  const totalCategories = projectCategories.filter(
    (category) => category !== "All Projects"
  ).length;

  const statistics = [
    {
      icon: Code2,
      value: totalProjects,
      label: "Technical Projects",
    },
    {
      icon: Star,
      value: featuredProjects,
      label: "Featured Projects",
    },
    {
      icon: CheckCircle,
      value: completedProjects,
      label: "Completed Projects",
    },
    {
      icon: Layers,
      value: totalCategories,
      label: "Technical Categories",
    },
  ];

  // Display featured projects first.

  
// Generate available project statuses automatically.

const projectStatuses = [
  "All Statuses",
  ...new Set(projects.map((project) => project.status)),
];

// Filter and sort projects.

const filteredProjects = useMemo(() => {
  const query = searchQuery.trim().toLowerCase();

  const matchingProjects = projects.filter((project) => {

    // Category filter

    const matchesCategory =
      selectedCategory === "All Projects" ||
      project.categories.includes(selectedCategory);

    // Status filter

    const matchesStatus =
      selectedStatus === "All Statuses" ||
      project.status === selectedStatus;

    // Searchable project information

    const searchableContent = [
      project.title,
      project.subtitle,
      project.description,
      project.objective,
      project.role,
      project.type,
      project.status,
      project.startYear,
      project.endYear,
      project.year,
      ...(project.categories || []),
      ...(project.technologies || []),
      ...(project.contributions || []),
      ...(project.results || []),
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();

    const matchesSearch =
      query === "" ||
      query.split(/\s+/).every((word) =>
        searchableContent.includes(word)
      );

    return (
      matchesCategory &&
      matchesStatus &&
      matchesSearch
    );
  });

  // Sort matching projects.

  return matchingProjects.sort((a, b) => {

    const yearA = Number(a.startYear ?? a.year ?? 0);
    const yearB = Number(b.startYear ?? b.year ?? 0);

    switch (sortBy) {

      case "newest":
        return yearB - yearA;

      case "oldest":
        return (
          (yearA || Infinity) -
          (yearB || Infinity)
        ) || 0;

      case "alphabetical":
        return a.title.localeCompare(b.title);

      case "alphabetical-desc":
        return b.title.localeCompare(a.title);

      case "featured":
      default:
        return (
          Number(b.featured) -
          Number(a.featured) ||
          yearB - yearA
        );
    }
  });

}, [
  selectedCategory,
  selectedStatus,
  searchQuery,
  sortBy,
]);

// Determine whether filters are active.

const hasActiveFilters =
  selectedCategory !== "All Projects" ||
  selectedStatus !== "All Statuses" ||
  searchQuery.trim() !== "" ||
  sortBy !== "featured";

// Reset all filters.

function resetFilters() {
  setSelectedCategory("All Projects");
  setSelectedStatus("All Statuses");
  setSearchQuery("");
  setSortBy("featured");
}


  return (
    <div className="projects-page">

      {/* ========================================
          PAGE INTRODUCTION
      ======================================== */}

      <section className="projects-hero">
        <div className="container">

          <p className="eyebrow">
            Technical Portfolio
          </p>

          <h1>Projects &amp; Innovation</h1>

          <div className="accent-line" />

          <h2>
            Transforming Ideas into Technical Solutions
          </h2>

          <p className="projects-hero-description">
            Explore my technical projects across software
            engineering, cybersecurity, artificial
            intelligence, data analytics, cloud computing,
            and interdisciplinary research.
          </p>

          <p className="projects-hero-description">
            These projects demonstrate my commitment to
            continuous learning, technical problem-solving,
            innovation, and applying computational
            approaches to real-world challenges.
          </p>

          <div className="projects-hero-actions">

            <a
              href="https://github.com/love24-code/projects-"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              <GitBranch
                size={18}
                aria-hidden="true"
              />
              Explore My GitHub
            </a>

            <a
              href="#project-gallery"
              className="btn btn-secondary"
            >
              Browse Projects
              <ArrowRight
                size={18}
                aria-hidden="true"
              />
            </a>

          </div>

        </div>
      </section>

      {/* ========================================
          PROJECT STATISTICS
      ======================================== */}

      <section
        className="projects-statistics"
        aria-label="Portfolio statistics"
      >
        <div className="container project-stats-grid">

          {statistics.map((statistic) => {
            const Icon = statistic.icon;

            return (
              <div
                className="project-stat"
                key={statistic.label}
              >
                <Icon
                  size={30}
                  aria-hidden="true"
                />

                <span className="project-stat-value">
                  {statistic.value}
                </span>

                <span className="project-stat-label">
                  {statistic.label}
                </span>
              </div>
            );
          })}

        </div>
      </section>

      {/* ========================================
          TECHNICAL AREAS
      ======================================== */}

      <section className="section projects-overview">
        <div className="container">

          <p className="eyebrow">
            Interdisciplinary Development
          </p>

          <h2 className="section-title">
            Exploring Technology Across Disciplines
          </h2>

          <div className="accent-line" />

          <p className="section-description">
            My projects reflect a combination of
            academic coursework, independent exploration,
            collaborative development, competitive
            cybersecurity, and applied research.
          </p>

          <div className="project-areas">

            {projectCategories
              .filter(
                (category) =>
                  category !== "All Projects"
              )
              .map((category) => {

                const categoryCount = projects.filter(
                  (project) =>
                    project.categories.includes(category)
                ).length;

                return (
                  <div
                    className="project-area"
                    key={category}
                  >
                    <span className="project-area-name">
                      {category}
                    </span>

                    <span className="project-area-count">
                      {categoryCount}{" "}
                      {categoryCount === 1
                        ? "Project"
                        : "Projects"}
                    </span>
                  </div>
                );
              })}

          </div>

        </div>
      </section>

      {/* ========================================
          PROJECT GALLERY
      ======================================== */}

      <section
        id="project-gallery"
        className="section projects-gallery"
      >
        <div className="container">

          <p className="eyebrow">
            Selected Technical Work
          </p>

          <h2 className="section-title">
            Project Gallery
          </h2>

          <p className="section-description">
            Discover my projects, technical contributions,
            development processes, technologies, and
            accomplishments.
          </p>

          
{/* ========================================
    PROJECT FILTERS
======================================== */}

<div className="project-filter-panel">

  <div className="project-filter-heading">

    <h3>
      <SlidersHorizontal
        size={22}
        aria-hidden="true"
      />
      Filter Projects
    </h3>

    {hasActiveFilters && (
      <button
        type="button"
        className="reset-filters-button"
        onClick={resetFilters}
      >
        <X size={16} aria-hidden="true" />
        Reset Filters
      </button>
    )}

  </div>

  {/* Search Bar */}

  <div className="project-search-section">

    <label htmlFor="project-search">
      Search Projects
    </label>

    <div className="project-search-wrapper">

      <Search
        size={21}
        aria-hidden="true"
      />

      <input
        id="project-search"
        type="search"
        className="project-search-input"
        placeholder="Search projects, technologies, or skills..."
        value={searchQuery}
        onChange={(event) =>
          setSearchQuery(event.target.value)
        }
      />

      {searchQuery && (
        <button
          type="button"
          className="clear-search-button"
          aria-label="Clear project search"
          onClick={() => setSearchQuery("")}
        >
          <X size={18} aria-hidden="true" />
        </button>
      )}

    </div>

  </div>

  {/* Category Filters */}

  <div className="project-category-filters">

    <h4 id="category-filter-label">
      Technical Category
    </h4>

    <div
      className="category-filter-buttons"
      role="group"
      aria-labelledby="category-filter-label"
    >

      {projectCategories.map((category) => {

        const count =
          category === "All Projects"
            ? projects.length
            : projects.filter((project) =>
                project.categories.includes(category)
              ).length;

        return (
          <button
            type="button"
            key={category}
            className={`category-filter-button ${
              selectedCategory === category
                ? "active"
                : ""
            }`}
            aria-pressed={
              selectedCategory === category
            }
            onClick={() =>
              setSelectedCategory(category)
            }
          >
            {category}

            <span className="category-filter-count">
              {count}
            </span>

          </button>
        );
      })}

    </div>

  </div>

  {/* Status and Sorting */}

  <div className="project-select-filters">

    <div className="project-filter-field">

      <label htmlFor="project-status">
        Project Status
      </label>

      <select
        id="project-status"
        value={selectedStatus}
        onChange={(event) =>
          setSelectedStatus(event.target.value)
        }
      >
        {projectStatuses.map((status) => (
          <option key={status} value={status}>
            {status}
          </option>
        ))}
      </select>

    </div>

    <div className="project-filter-field">

      <label htmlFor="project-sort">
        Sort Projects
      </label>

      <select
        id="project-sort"
        value={sortBy}
        onChange={(event) =>
          setSortBy(event.target.value)
        }
      >
        <option value="featured">
          Featured First
        </option>

        <option value="newest">
          Newest First
        </option>

        <option value="oldest">
          Oldest First
        </option>

        <option value="alphabetical">
          Alphabetical (A–Z)
        </option>

        <option value="alphabetical-desc">
          Alphabetical (Z–A)
        </option>

      </select>

    </div>

  </div>

</div>


          
{/* Project Results Count */}

<div className="project-gallery-header">

  <p
    className="project-results-count"
    role="status"
    aria-live="polite"
  >
    Showing {filteredProjects.length} of{" "}
    {totalProjects} projects
  </p>

  {selectedCategory !== "All Projects" && (
    <span className="active-category-label">
      {selectedCategory}
    </span>
  )}

</div>

{/* Filtered Project Gallery */}

{filteredProjects.length > 0 ? (

  <div className="projects-grid">

    {filteredProjects.map((project) => (
      <ProjectCard
        key={project.id}
        project={project}
      />
    ))}

  </div>

) : (

  <div className="project-empty-state">

    <FolderOpen
      size={64}
      strokeWidth={1.5}
      aria-hidden="true"
    />

    <h3>No Matching Projects</h3>

    <p>
      No projects match your current search
      or filter selections.
    </p>

    <p>
      Try a different keyword or reset your filters.
    </p>

    <button
      type="button"
      className="btn btn-primary"
      onClick={resetFilters}
    >
      Reset All Filters
    </button>

  </div>

)}


                  </div>
      </section>

      {/* ========================================
          FUTURE DEVELOPMENT
      ======================================== */}

      <section className="section projects-future">
        <div className="container">

          <p className="eyebrow">
            Continuous Innovation
          </p>

          <h2 className="section-title">
            Always Building Something New
          </h2>

          <div className="accent-line" />

          <p>
            My portfolio continues to evolve as I explore
            new technologies, strengthen my technical
            skills, and pursue interdisciplinary research
            opportunities.
          </p>

          <p>
            I am particularly interested in developing
            projects that connect computer science with
            cybersecurity, scientific research, healthcare,
            sports analytics, and public policy.
          </p>

          <Link
            to="/research"
            className="projects-text-link"
          >
            Explore My Research Interests
            <ArrowRight
              size={18}
              aria-hidden="true"
            />
          </Link>

        </div>
      </section>

      {/* ========================================
          CALL TO ACTION
      ======================================== */}

      <section className="projects-cta">
        <div className="container">

          <p className="eyebrow">
            Let's Collaborate
          </p>

          <h2>
            Building Solutions Through Technology
          </h2>

          <p>
            I welcome opportunities to collaborate on
            software engineering, cybersecurity,
            artificial intelligence, data analytics,
            and interdisciplinary research projects.
          </p>

          <div className="projects-cta-buttons">

            <Link
              to="/contact"
              className="btn btn-primary"
            >
              Get in Touch
              <ArrowRight
                size={18}
                aria-hidden="true"
              />
            </Link>

            <a
              href="https://github.com/love24-code/projects-"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
            >
              <GitBranch
                size={18}
                aria-hidden="true"
              />
              View GitHub Profile
            </a>

          </div>

        </div>
      </section>

    </div>
  );
}
