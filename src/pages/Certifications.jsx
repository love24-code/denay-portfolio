import { useState } from "react";
import { Link } from "react-router-dom";

import {
  Award,
  ShieldCheck,
  Brain,
  BookOpen,
  Building2,
  Search,
  Filter,
  X,
  Star,
  ArrowRight,
  Download,
  Code2,
  GraduationCap,
  BriefcaseBusiness,
} from "lucide-react";

import CertificationCard from "../components/CertificationCard";
import ProfessionalDevelopment from "../components/ProfessionalDevelopment";
import CertificationCompetencies from "../components/CertificationCompetencies";
import "../styles/certifications.css";

import {
  certifications,
  certificationCategories,
  certificationTypes,
  certificationIssuers,
} from "../data/certifications";


// ========================================
// CERTIFICATIONS PAGE
// ========================================

export default function Certifications() {

  // ========================================
  // FILTER STATE
  // ========================================

  const [activeCategory, setActiveCategory] =
    useState("All Certifications");

  const [activeType, setActiveType] =
    useState("All Credential Types");

  const [activeIssuer, setActiveIssuer] =
    useState("All Issuers");

  const [searchQuery, setSearchQuery] =
    useState("");

  const [featuredOnly, setFeaturedOnly] =
    useState(false);


  // ========================================
  // CERTIFICATION STATISTICS
  // ========================================

  const totalCredentials =
    certifications.length;

  const completedCredentials =
    certifications.filter(
      (item) => item.status === "Completed"
    ).length;

  const professionalCertificates =
    certifications.filter(
      (item) =>
        item.type === "Professional Certificate"
    ).length;

  const trainingCredentials =
    certifications.filter(
      (item) =>
        item.type === "Training Credential"
    ).length;

  const cybersecurityCredentials =
    certifications.filter(
      (item) =>
        item.category === "Cybersecurity"
    ).length;

  const totalIssuers =
    new Set(
      certifications.map((item) => item.issuer)
    ).size;

  const statistics = [
    {
      label: "Professional Credentials",
      value: totalCredentials,
      icon: Award,
    },
    {
      label: "Professional Certificates",
      value: professionalCertificates,
      icon: GraduationCap,
    },
    {
      label: "Cybersecurity Credentials",
      value: cybersecurityCredentials,
      icon: ShieldCheck,
    },
    {
      label: "Issuing Organizations",
      value: totalIssuers,
      icon: Building2,
    },
  ];


  // ========================================
  // SEARCH AND FILTERING
  // ========================================

  const normalizedSearch =
    searchQuery.trim().toLowerCase();

  const filteredCertifications =
    certifications
      .filter((item) => {

        const matchesCategory =
          activeCategory === "All Certifications" ||
          item.category === activeCategory;

        const matchesType =
          activeType === "All Credential Types" ||
          item.type === activeType;

        const matchesIssuer =
          activeIssuer === "All Issuers" ||
          item.issuer === activeIssuer;

        const matchesFeatured =
          !featuredOnly || item.featured;

        const searchableContent = [
          item.title,
          item.issuer,
          item.platform,
          item.category,
          item.type,
          item.status,
          item.description,
          ...(item.competencies || []),
          ...(item.technologies || []),
          ...(item.applications || []),
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();

        const matchesSearch =
          searchableContent.includes(
            normalizedSearch
          );

        return (
          matchesCategory &&
          matchesType &&
          matchesIssuer &&
          matchesFeatured &&
          matchesSearch
        );
      })
      .sort((a, b) => {

        const professionalDifference =
          Number(
            b.type === "Professional Certificate"
          ) -
          Number(
            a.type === "Professional Certificate"
          );

        if (professionalDifference !== 0) {
          return professionalDifference;
        }

        return (
          Number(b.featured) -
          Number(a.featured)
        );
      });


  // ========================================
  // RESET FILTERS
  // ========================================

  const hasActiveFilters =
    activeCategory !== "All Certifications" ||
    activeType !== "All Credential Types" ||
    activeIssuer !== "All Issuers" ||
    searchQuery.length > 0 ||
    featuredOnly;

  function resetFilters() {
    setActiveCategory("All Certifications");
    setActiveType("All Credential Types");
    setActiveIssuer("All Issuers");
    setSearchQuery("");
    setFeaturedOnly(false);
  }


  return (
    <div className="certifications-page">

      {/* ========================================
          HERO SECTION
      ======================================== */}

      <section className="certifications-hero section">

        <div className="container">

          <p className="eyebrow">
            Continuous Learning &amp; Technical Development
          </p>

          <h1>
            Certifications &amp; Professional Development
          </h1>

          <div className="accent-line" />

          <h2 className="certifications-hero-subtitle">
            Building Technical Expertise Through
            Continuous Learning
          </h2>

          <p className="certifications-hero-description">
            My professional development extends beyond
            traditional academic coursework through
            specialized technical training, professional
            certificate programs, and practical learning
            experiences.
          </p>

          <p className="certifications-hero-description">
            These credentials complement my academic
            background in computer science, mathematics,
            and political science, with particular emphasis
            on cybersecurity, artificial intelligence,
            software engineering, and information security.
          </p>

          <div className="certifications-hero-actions">

            <a
              href="#certification-collection"
              className="btn btn-primary"
            >

              <Award
                size={19}
                aria-hidden="true"
              />

              Explore My Credentials

            </a>

            <a
              href="/documents/Denay_Stokely_Resume.pdf"
              download="Denay_Stokely_Resume.pdf"
              className="btn btn-secondary"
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
          CERTIFICATION STATISTICS
      ======================================== */}

      <section
        className="certification-statistics"
        aria-label="Professional credential statistics"
      >

        <div className="container">

          <div className="certification-stats-grid">

            {statistics.map((statistic) => {
              const Icon = statistic.icon;

              return (
                <div
                  key={statistic.label}
                  className="certification-stat-card"
                >

                  <Icon
                    size={28}
                    strokeWidth={1.7}
                    aria-hidden="true"
                  />

                  <span className="certification-stat-value">
                    {statistic.value}
                  </span>

                  <span className="certification-stat-label">
                    {statistic.label}
                  </span>

                </div>
              );
            })}

          </div>

        </div>

      </section>


      {/* ========================================
          CERTIFICATION COLLECTION
      ======================================== */}

      <section
        id="certification-collection"
        className="certification-collection section"
      >

        <div className="container">

          <p className="eyebrow">
            Professional Credentials
          </p>

          <h2 className="section-title">
            Certifications &amp; Training
          </h2>

          <div className="accent-line" />

          <p className="section-description">
            Explore my professional certificates and
            specialized training credentials across
            cybersecurity, artificial intelligence,
            and software engineering.
          </p>


          {/* Collection Summary */}

          <div className="certification-collection-summary">

            <span>
              <strong>{completedCredentials}</strong>
              {" "}Completed Credentials
            </span>

            <span>
              <strong>{professionalCertificates}</strong>
              {" "}Professional Certificates
            </span>

            <span>
              <strong>{trainingCredentials}</strong>
              {" "}Training Credentials
            </span>

          </div>


          {/* ========================================
              FILTER CONTROLS
          ======================================== */}

          <div className="card certification-filter-container">

            <div className="certification-filter-heading">

              <div>

                <Filter
                  size={22}
                  aria-hidden="true"
                />

                <h3>Explore Credentials</h3>

              </div>

              {hasActiveFilters && (
                <button
                  type="button"
                  className="certification-reset-button"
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


            {/* Search Input */}

            <div className="certification-search-group">

              <label htmlFor="certification-search">
                Search Credentials
              </label>

              <div className="certification-search-input">

                <Search
                  size={20}
                  aria-hidden="true"
                />

                <input
                  id="certification-search"
                  type="search"
                  placeholder="Search credentials, skills, technologies, or issuers..."
                  value={searchQuery}
                  onChange={(event) =>
                    setSearchQuery(event.target.value)
                  }
                />

              </div>

            </div>


            {/* Dropdown Filters */}

            <div className="certification-filter-grid">

              <div className="certification-filter-group">

                <label htmlFor="certification-category">
                  Technical Category
                </label>

                <select
                  id="certification-category"
                  value={activeCategory}
                  onChange={(event) =>
                    setActiveCategory(event.target.value)
                  }
                >

                  {certificationCategories.map(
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


              <div className="certification-filter-group">

                <label htmlFor="certification-type">
                  Credential Type
                </label>

                <select
                  id="certification-type"
                  value={activeType}
                  onChange={(event) =>
                    setActiveType(event.target.value)
                  }
                >

                  {certificationTypes.map((type) => (
                    <option
                      key={type}
                      value={type}
                    >
                      {type}
                    </option>
                  ))}

                </select>

              </div>


              <div className="certification-filter-group">

                <label htmlFor="certification-issuer">
                  Issuing Organization
                </label>

                <select
                  id="certification-issuer"
                  value={activeIssuer}
                  onChange={(event) =>
                    setActiveIssuer(event.target.value)
                  }
                >

                  {certificationIssuers.map(
                    (issuer) => (
                      <option
                        key={issuer}
                        value={issuer}
                      >
                        {issuer}
                      </option>
                    )
                  )}

                </select>

              </div>

            </div>


            {/* Featured Credentials */}

            <label className="certification-featured-filter">

              <input
                type="checkbox"
                checked={featuredOnly}
                onChange={(event) =>
                  setFeaturedOnly(event.target.checked)
                }
              />

              <Star
                size={18}
                aria-hidden="true"
              />

              Show featured credentials only

            </label>

          </div>


          {/* ========================================
              RESULTS COUNT
          ======================================== */}

          <p
            className="certification-results-count"
            role="status"
            aria-live="polite"
          >
            Showing {filteredCertifications.length} of{" "}
            {totalCredentials} credentials
          </p>


          {/* ========================================
              CERTIFICATION CARDS
          ======================================== */}

          {filteredCertifications.length > 0 ? (

            <div className="certification-card-grid">

              {filteredCertifications.map(
                (certification) => (

                  <CertificationCard
                    key={certification.id}
                    certification={certification}
                  />

                )
              )}

            </div>

          ) : (

            <div className="card certification-empty-state">

              <Search
                size={48}
                strokeWidth={1.5}
                aria-hidden="true"
              />

              <h3>No Credentials Found</h3>

              <p>
                No credentials match your current
                search or filter selections.
                Try adjusting your criteria.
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


      <ProfessionalDevelopment />


      <CertificationCompetencies />


      {/* ========================================
          PROFESSIONAL CONNECTIONS
      ======================================== */}

      <section className="certification-connections section">

        <div className="container">

          <p className="eyebrow">
            Applied Professional Development
          </p>

          <h2 className="section-title">
            Connecting Knowledge &amp; Practice
          </h2>

          <div className="accent-line" />

          <p className="section-description">
            My professional training complements my
            academic studies, technical projects,
            research activities, and professional
            experiences.
          </p>

          <div className="certification-connections-grid">

            <article className="card certification-connection-card">

              <Code2
                size={30}
                aria-hidden="true"
              />

              <h3>Technical Projects</h3>

              <p>
                Explore how my technical knowledge
                connects with software engineering,
                cybersecurity, artificial intelligence,
                and cloud computing projects.
              </p>

              <Link
                to="/projects"
                className="certification-text-link"
              >

                Explore Projects

                <ArrowRight
                  size={17}
                  aria-hidden="true"
                />

              </Link>

            </article>


            <article className="card certification-connection-card">

              <BriefcaseBusiness
                size={30}
                aria-hidden="true"
              />

              <h3>Professional Experience</h3>

              <p>
                Discover how continuous learning
                complements my research, data analytics,
                artificial intelligence evaluation,
                and professional responsibilities.
              </p>

              <Link
                to="/experience"
                className="certification-text-link"
              >

                View Experience

                <ArrowRight
                  size={17}
                  aria-hidden="true"
                />

              </Link>

            </article>


            <article className="card certification-connection-card">

              <BookOpen
                size={30}
                aria-hidden="true"
              />

              <h3>Research &amp; Innovation</h3>

              <p>
                Explore the relationship between
                professional training, interdisciplinary
                research, cybersecurity investigations,
                and emerging computational technologies.
              </p>

              <Link
                to="/research"
                className="certification-text-link"
              >

                Explore Research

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
          PROFESSIONAL DEVELOPMENT CTA
      ======================================== */}

      <section className="certification-cta section">

        <div className="container">

          <div className="certification-cta-content">

            <Brain
              size={42}
              strokeWidth={1.5}
              aria-hidden="true"
            />

            <p className="eyebrow">
              Lifelong Learning
            </p>

            <h2>
              Committed to Continuous
              Professional Development
            </h2>

            <p>
              I am committed to expanding my technical
              knowledge, pursuing advanced academic
              opportunities, and developing the skills
              necessary to contribute to complex
              technological and security challenges.
            </p>

            <div className="certification-cta-actions">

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
                to="/education"
                className="btn btn-secondary"
              >

                Explore My Education

              </Link>

            </div>

          </div>

        </div>

      </section>

    </div>
  );
}