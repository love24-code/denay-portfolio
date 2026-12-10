import { useState } from "react";
import { Link } from "react-router-dom";

import {
  Users,
  Award,
  Building2,
  Target,
  Search,
  Filter,
  X,
  Star,
  ArrowRight,
  Download,
  HeartHandshake,
  GraduationCap,
  BriefcaseBusiness,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";

import LeadershipCard from "../components/LeadershipCard";
import LeadershipCompetencies from "../components/LeadershipCompetencies";
import LeadershipPhilosophy from "../components/LeadershipPhilosophy";
import "../styles/leadership.css";

import {
  leadership,
  leadershipCategories,
  leadershipPositions,
  leadershipCompetencies,
} from "../data/leadership";


// ========================================
// POSITION STATUS FILTER OPTIONS
// ========================================

const leadershipStatuses = [
  "All Position Statuses",
  ...new Set(
    leadershipPositions
      .map((position) => position.status)
      .filter(
        (status) =>
          status && status !== "Unspecified"
      )
  ),
];


// ========================================
// MAIN LEADERSHIP PAGE
// ========================================

export default function Leadership() {

  // ========================================
  // FILTER STATE
  // ========================================

  const [activeCategory, setActiveCategory] =
    useState("All Leadership");

  const [activeStatus, setActiveStatus] =
    useState("All Position Statuses");

  const [searchQuery, setSearchQuery] =
    useState("");

  const [featuredOnly, setFeaturedOnly] =
    useState(false);


  // ========================================
  // DYNAMIC LEADERSHIP STATISTICS
  // ========================================

  const totalOrganizations =
    leadership.length;

  const totalPositions =
    leadershipPositions.length;

  const executivePositions =
    leadershipPositions.filter(
      (position) => position.executive
    ).length;

  const currentPositions =
    leadershipPositions.filter(
      (position) =>
        position.status === "Current"
    ).length;

  const totalCompetencies =
    leadershipCompetencies.length;

  const featuredOrganizations =
    leadership.filter(
      (item) => item.featured
    ).length;


  const statistics = [
    {
      label: "Organizations & Programs",
      value: totalOrganizations,
      icon: Building2,
    },

    {
      label: "Leadership Positions",
      value: totalPositions,
      icon: Users,
    },

    {
      label: "Executive & Officer Positions",
      value: executivePositions,
      icon: Award,
    },

    {
      label: "Leadership Competencies",
      value: totalCompetencies,
      icon: Target,
    },
  ];


  // ========================================
  // SEARCH AND FILTERING
  // ========================================

  const normalizedSearch =
    searchQuery.trim().toLowerCase();

  const filteredLeadership = leadership

    .filter((item) => {

      const matchesCategory =
        activeCategory === "All Leadership" ||
        item.category === activeCategory;

      const matchesStatus =
        activeStatus === "All Position Statuses" ||
        item.positions.some(
          (position) =>
            position.status === activeStatus
        );

      const matchesFeatured =
        !featuredOnly || item.featured;

      const searchableContent = [
        item.organization,
        item.institution,
        item.category,
        item.description,
        item.startDate,
        item.endDate,

        ...(item.competencies || []),
        ...(item.contributions || []),
        ...(item.focusAreas || []),
        ...(item.impactAreas || []),

        ...item.positions.flatMap(
          (position) => [
            position.title,
            position.status,
            position.startDate,
            position.endDate,
            ...(position.responsibilities || []),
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
      (first, second) =>
        Number(second.featured) -
        Number(first.featured)
    );


  // ========================================
  // FILTER MANAGEMENT
  // ========================================

  const filtersActive =
    activeCategory !== "All Leadership" ||
    activeStatus !== "All Position Statuses" ||
    searchQuery.length > 0 ||
    featuredOnly;

  function resetFilters() {

    setActiveCategory("All Leadership");

    setActiveStatus("All Position Statuses");

    setSearchQuery("");

    setFeaturedOnly(false);

  }


  return (
    <div className="leadership-page">

      {/* ========================================
          LEADERSHIP HERO
      ======================================== */}

      <section className="leadership-hero section">

        <div className="container">

          <p className="eyebrow">
            Service, Leadership &amp; Community
          </p>

          <h1>
            Leadership &amp; Community Engagement
          </h1>

          <div className="accent-line" />

          <h2 className="leadership-hero-subtitle">

            Leading Through Service, Accountability
            &amp; Purpose

          </h2>

          <p className="leadership-hero-description">

            My leadership experiences extend beyond
            technical and academic development into
            organizational management, financial
            stewardship, student mentorship, and
            community engagement.

          </p>

          <p className="leadership-hero-description">

            Through executive leadership, STEM
            organizations, peer education, and
            university service, I have developed
            an interdisciplinary approach to
            leadership that emphasizes responsibility,
            collaboration, adaptability, and
            meaningful contributions to the
            communities I serve.

          </p>

          <div className="leadership-hero-actions">

            <a
              href="#leadership-collection"
              className="btn btn-primary"
            >

              <Users
                size={19}
                aria-hidden="true"
              />

              Explore My Leadership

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
          LEADERSHIP STATISTICS
      ======================================== */}

      <section
        className="leadership-statistics"
        aria-label="Leadership statistics"
      >

        <div className="container">

          <div className="leadership-stats-grid">

            {statistics.map((statistic) => {

              const Icon = statistic.icon;

              return (
                <div
                  key={statistic.label}
                  className="leadership-stat-card"
                >

                  <Icon
                    size={30}
                    strokeWidth={1.7}
                    aria-hidden="true"
                  />

                  <span className="leadership-stat-value">

                    {statistic.value}

                  </span>

                  <span className="leadership-stat-label">

                    {statistic.label}

                  </span>

                </div>
              );
            })}

          </div>

        </div>

      </section>


      {/* ========================================
          LEADERSHIP COLLECTION
      ======================================== */}

      <section
        id="leadership-collection"
        className="leadership-collection section"
      >

        <div className="container">

          <p className="eyebrow">
            Organizational Involvement &amp; Service
          </p>

          <h2 className="section-title">

            Leadership Experience

          </h2>

          <div className="accent-line" />

          <p className="section-description">

            Explore my leadership positions,
            organizational responsibilities,
            professional involvement, and
            contributions to student and
            university communities.

          </p>


          {/* ========================================
              COLLECTION SUMMARY
          ======================================== */}

          <div className="leadership-collection-summary">

            <span>

              <strong>{totalOrganizations}</strong>

              {" "}Organizations &amp; Programs

            </span>

            <span>

              <strong>{totalPositions}</strong>

              {" "}Leadership Positions

            </span>

            <span>

              <strong>{currentPositions}</strong>

              {" "}Positions Listed as Current

            </span>

            <span>

              <strong>{featuredOrganizations}</strong>

              {" "}Featured Organizations

            </span>

          </div>


          {/* ========================================
              SEARCH AND FILTER CONTAINER
          ======================================== */}

          <div className="card leadership-filter-container">

            <div className="leadership-filter-heading">

              <div>

                <Filter
                  size={23}
                  aria-hidden="true"
                />

                <h3>Explore Leadership</h3>

              </div>

              {filtersActive && (

                <button
                  type="button"
                  className="leadership-reset-button"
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


            {/* SEARCH INPUT */}

            <div className="leadership-search-group">

              <label htmlFor="leadership-search">

                Search Leadership Experiences

              </label>

              <div className="leadership-search-input">

                <Search
                  size={20}
                  aria-hidden="true"
                />

                <input
                  id="leadership-search"
                  type="search"
                  value={searchQuery}
                  onChange={(event) =>
                    setSearchQuery(event.target.value)
                  }
                  placeholder="Search organizations, positions, skills..."
                />

              </div>

            </div>


            {/* CATEGORY AND STATUS FILTERS */}

            <div className="leadership-filter-grid">

              <div className="leadership-filter-group">

                <label htmlFor="leadership-category">

                  Leadership Category

                </label>

                <select
                  id="leadership-category"
                  value={activeCategory}
                  onChange={(event) =>
                    setActiveCategory(event.target.value)
                  }
                >

                  {leadershipCategories.map(
                    (category) => (

                      <option
                        key={category}
                        value={category}
                      >

                        {category}

                      </option>

                    )
                  )}

                </select>

              </div>


              <div className="leadership-filter-group">

                <label htmlFor="leadership-status">

                  Position Status

                </label>

                <select
                  id="leadership-status"
                  value={activeStatus}
                  onChange={(event) =>
                    setActiveStatus(event.target.value)
                  }
                >

                  {leadershipStatuses.map(
                    (status) => (

                      <option
                        key={status}
                        value={status}
                      >

                        {status}

                      </option>

                    )
                  )}

                </select>

              </div>

            </div>


            {/* FEATURED FILTER */}

            <label className="leadership-featured-filter">

              <input
                type="checkbox"
                checked={featuredOnly}
                onChange={(event) =>
                  setFeaturedOnly(event.target.checked)
                }
              />

              <Star
                size={17}
                aria-hidden="true"
              />

              Show featured leadership experiences only

            </label>

          </div>


          {/* ========================================
              SEARCH RESULTS COUNT
          ======================================== */}

          <p
            className="leadership-results-count"
            role="status"
            aria-live="polite"
          >

            Showing {filteredLeadership.length} of{" "}
            {totalOrganizations} organizations
            and programs

          </p>


          {/* ========================================
              LEADERSHIP CARD COLLECTION
          ======================================== */}

          {filteredLeadership.length > 0 ? (

            <div className="leadership-card-grid">

              {filteredLeadership.map((item) => (

                <LeadershipCard
                  key={item.id}
                  leadership={item}
                />

              ))}

            </div>

          ) : (

            <div className="card leadership-empty-state">

              <Search
                size={48}
                strokeWidth={1.5}
                aria-hidden="true"
              />

              <h3>
                No Leadership Experiences Found
              </h3>

              <p>

                No organizations match your current
                search or filter selections. Try
                adjusting your criteria.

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


      <LeadershipCompetencies />


      <LeadershipPhilosophy />


      {/* ========================================
          PROFESSIONAL CONNECTIONS
      ======================================== */}

      <section className="leadership-connections section">

        <div className="container">

          <p className="eyebrow">

            Interdisciplinary Professional Development

          </p>

          <h2 className="section-title">

            Connecting Leadership &amp; Professional Growth

          </h2>

          <div className="accent-line" />

          <p className="section-description">

            My leadership experiences complement
            my technical expertise, academic
            development, and professional
            responsibilities.

          </p>

          <div className="leadership-connections-grid">


            {/* PROFESSIONAL EXPERIENCE */}

            <article className="card leadership-connection-card">

              <BriefcaseBusiness
                size={36}
                strokeWidth={1.7}
                aria-hidden="true"
              />

              <h3>Professional Experience</h3>

              <p>

                Applying communication,
                accountability, collaboration,
                and organizational skills across
                research, student support, and
                technical professional environments.

              </p>

              <Link
                to="/experience"
                className="leadership-text-link"
              >

                Explore Professional Experience

                <ArrowRight
                  size={17}
                  aria-hidden="true"
                />

              </Link>

            </article>


            {/* TECHNICAL LEADERSHIP */}

            <article className="card leadership-connection-card">

              <ShieldCheck
                size={36}
                strokeWidth={1.7}
                aria-hidden="true"
              />

              <h3>Technical Leadership</h3>

              <p>

                Connecting organizational leadership
                with collaborative technical projects,
                cybersecurity education, software
                development, and interdisciplinary
                problem-solving.

              </p>

              <Link
                to="/projects"
                className="leadership-text-link"
              >

                Explore Technical Projects

                <ArrowRight
                  size={17}
                  aria-hidden="true"
                />

              </Link>

            </article>


            {/* ACADEMIC DEVELOPMENT */}

            <article className="card leadership-connection-card">

              <GraduationCap
                size={36}
                strokeWidth={1.7}
                aria-hidden="true"
              />

              <h3>Academic Development</h3>

              <p>

                Balancing leadership commitments
                with interdisciplinary academic
                studies, research responsibilities,
                and continued professional
                development.

              </p>

              <Link
                to="/education"
                className="leadership-text-link"
              >

                Explore My Education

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
          LEADERSHIP CALL TO ACTION
      ======================================== */}

      <section className="leadership-cta section">

        <div className="container">

          <div className="leadership-cta-content">

            <HeartHandshake
              size={54}
              strokeWidth={1.5}
              aria-hidden="true"
            />

            <p className="eyebrow">

              Leadership, Service &amp; Collaboration

            </p>

            <h2>

              Committed to Meaningful Leadership
              &amp; Community Impact

            </h2>

            <p>

              I am committed to developing as
              a technical professional and
              community-centered leader through
              continuous learning, collaboration,
              mentorship, and responsible
              organizational service.

            </p>

            <div className="leadership-cta-actions">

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

                <TrendingUp
                  size={18}
                  aria-hidden="true"
                />

                Learn More About Me

              </Link>

            </div>

          </div>

        </div>

      </section>

    </div>
  );
}