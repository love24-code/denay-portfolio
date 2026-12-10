import { useState } from "react";
import { Link } from "react-router-dom";

import {
  FlaskConical,
  BookOpen,
  Telescope,
  Layers,
  Search,
  Filter,
  X,
  ArrowRight,
  Download,
  Star,
  ChartNoAxesCombined,
  Database,
  Brain,
  ShieldCheck,
  Atom,
  Network,
  Code2,
  CheckCircle,
  HeartPulse,
  Leaf,
  GraduationCap,
  Globe,
  Target,
  Dna,
} from "lucide-react";

import ResearchCard from "../components/ResearchCard";
import "../styles/research.css";

import {
  research,
  researchInterests,
  researchCategories,
  researchStatuses,
  researchMethodologies,
  researchTechnologies,
} from "../data/research";

// ========================================
// RESEARCH METHODOLOGY GROUPS
// ========================================

const methodologyGroups = [
  {
    id: "quantitative-research",

    title: "Quantitative & Statistical Research",

    icon: ChartNoAxesCombined,

    description:
      "Applying mathematical, statistical, and quantitative techniques to investigate patterns, relationships, and measurable outcomes.",

    methodologies: [
      "Quantitative Research",
      "Statistical Analysis",
      "Exploratory Data Analysis",
      "Predictive Modeling",
      "Probability Assessment",
      "Data Visualization",
    ],
  },

  {
    id: "data-governance",

    title: "Data Management & Governance",

    icon: Database,

    description:
      "Supporting reliable and reproducible research through structured data management, systematic validation, and documented research workflows.",

    methodologies: [
      "Data Collection",
      "Data Cleaning",
      "Data Validation",
      "Data Preprocessing",
      "Primary Source Verification",
      "Data Governance",
      "Process Automation",
      "Research Documentation",
    ],
  },

  {
    id: "machine-learning",

    title: "Artificial Intelligence & Machine Learning",

    icon: Brain,

    description:
      "Developing and evaluating computational models to investigate complex problems, identify patterns, and support predictive analysis.",

    methodologies: [
      "Feature Engineering",
      "Supervised Machine Learning",
      "Binary Classification",
      "Temporal Dataset Splitting",
      "Hyperparameter Optimization",
      "Model Evaluation",
      "Generative AI",
      "Prompt Engineering",
    ],
  },

  {
    id: "cybersecurity-research",

    title: "Cybersecurity Research",

    icon: ShieldCheck,

    description:
      "Investigating cybersecurity incidents, organizational vulnerabilities, security controls, and strategies for improving system resilience.",

    methodologies: [
      "Cybersecurity Case Study Analysis",
      "Threat Analysis",
      "Security Control Assessment",
      "Incident Analysis",
      "Risk Assessment",
    ],
  },

  {
    id: "scientific-computing",

    title: "Scientific & Computational Research",

    icon: Atom,

    description:
      "Exploring computational environments, simulations, and emerging technologies that support scientific investigation and technical discovery.",

    methodologies: [
      "Computational Simulation",
      "Scientific Computing",
      "Technical Laboratory Exercises",
      "Exploratory Learning",
    ],
  },

  {
    id: "interdisciplinary-research",

    title: "Applied & Interdisciplinary Research",

    icon: Network,

    description:
      "Integrating methodologies across computer science, mathematics, political science, healthcare, and other interdisciplinary research areas.",

    methodologies: [
      "Healthcare Data Analysis",
      "Qualitative Assessment",
      "Literature Review",
    ],
  },
];

// ========================================
// RESEARCH INTEREST ICONS
// ========================================

const researchInterestIcons = {
  security: ShieldCheck,
  healthcare: HeartPulse,
  biology: Leaf,
  quantum: Atom,
  research: FlaskConical,
  analytics: ChartNoAxesCombined,
};


// ========================================
// GRADUATE RESEARCH PRIORITIES
// ========================================

const graduateResearchPriorities = [
  {
    id: "cybersecurity-national-security",

    title: "Cybersecurity & National Security",

    icon: ShieldCheck,

    description:
      "Investigating security challenges affecting government information systems, national defense, critical infrastructure, and organizational resilience.",

    topics: [
      "Cyber Defense",
      "Critical Infrastructure Protection",
      "Security Architecture",
      "Cybersecurity Policy",
      "National Security",
    ],
  },

  {
    id: "healthcare-bioinformatics-security",

    title: "Healthcare & Bioinformatics Security",

    icon: Dna,

    description:
      "Exploring approaches to protecting biomedical information, healthcare infrastructure, genomic data, and computational biological research environments.",

    topics: [
      "Biomedical Data Security",
      "Healthcare Cybersecurity",
      "Genomic Data Privacy",
      "Medical Device Security",
      "Bioinformatics Security",
    ],
  },

  {
    id: "interdisciplinary-computational-research",

    title: "Interdisciplinary Computational Research",

    icon: Network,

    description:
      "Integrating computer science, mathematics, political science, and emerging computational methodologies to investigate complex security and scientific challenges.",

    topics: [
      "Computational Research",
      "Mathematical Modeling",
      "Data Governance",
      "Emerging Technologies",
      "Interdisciplinary Problem-Solving",
    ],
  },
];

// ========================================
// MAIN RESEARCH PAGE
// ========================================

export default function Research() {
  const [activeCategory, setActiveCategory] =
    useState("All Research");

  const [activeStatus, setActiveStatus] =
    useState("All Statuses");

  const [searchQuery, setSearchQuery] =
    useState("");

  const [featuredOnly, setFeaturedOnly] =
    useState(false);


  // ========================================
  // RESEARCH STATISTICS
  // ========================================

  const totalResearch = research.length;

  const ongoingResearch = research.filter(
    (item) => item.status === "Ongoing"
  ).length;

  const completedResearch = research.filter(
    (item) => item.status === "Completed"
  ).length;

  const totalDisciplines = new Set(
    research.map((item) => item.category)
  ).size;
// ========================================
// RESEARCH METHODOLOGY STATISTICS
// ========================================

const totalMethodologies =
  researchMethodologies.length;

const totalResearchTechnologies =
  researchTechnologies.length;

const availableMethodologyGroups =
  methodologyGroups
    .map((group) => ({
      ...group,

      methodologies: group.methodologies.filter(
        (methodology) =>
          researchMethodologies.includes(methodology)
      ),
    }))
    .filter(
      (group) => group.methodologies.length > 0
    );

const groupedMethodologies = new Set(
  availableMethodologyGroups.flatMap(
    (group) => group.methodologies
  )
);

const additionalMethodologies =
  researchMethodologies.filter(
    (methodology) =>
      !groupedMethodologies.has(methodology)
  );
  const statistics = [
    {
      label: "Research Experiences & Projects",
      value: totalResearch,
      icon: FlaskConical,
    },
    {
      label: "Ongoing Research",
      value: ongoingResearch,
      icon: BookOpen,
    },
    {
      label: "Research Disciplines",
      value: totalDisciplines,
      icon: Layers,
    },
    {
      label: "Future Research Areas",
      value: researchInterests.length,
      icon: Telescope,
    },
  ];


  // ========================================
  // RESEARCH FILTERING
  // ========================================

  const normalizedSearch =
    searchQuery.trim().toLowerCase();

  const filteredResearch = research
    .filter((item) => {
      const matchesCategory =
        activeCategory === "All Research" ||
        item.category === activeCategory;

      const matchesStatus =
        activeStatus === "All Statuses" ||
        item.status === activeStatus;

      const matchesFeatured =
        !featuredOnly || item.featured;

      const searchableContent = [
        item.title,
        item.subtitle,
        item.description,
        item.objective,
        item.category,
        item.type,
        item.organization,
        item.role,
        ...(item.researchQuestions ?? []),
        ...(item.methodologies ?? []),
        ...(item.technologies ?? []),
        ...(item.contributions ?? []),
        ...(item.outcomes ?? []),
        ...(item.limitations ?? []),
        ...(item.futureDirections ?? []),
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      const matchesSearch =
        !normalizedSearch ||
        searchableContent.includes(normalizedSearch);

      return (
        matchesCategory &&
        matchesStatus &&
        matchesFeatured &&
        matchesSearch
      );
    })
    .sort(
      (a, b) =>
        Number(Boolean(b.featured)) -
        Number(Boolean(a.featured))
    );


  // ========================================
  // RESET FILTERS
  // ========================================

  function resetFilters() {
    setActiveCategory("All Research");
    setActiveStatus("All Statuses");
    setSearchQuery("");
    setFeaturedOnly(false);
  }

  const hasActiveFilters =
    activeCategory !== "All Research" ||
    activeStatus !== "All Statuses" ||
    searchQuery.trim() !== "" ||
    featuredOnly;


  return (
    <div className="research-page">

      {/* ========================================
          RESEARCH HERO
      ======================================== */}

      <section className="research-hero section">
        <div className="container">

          <p className="eyebrow">
            Scientific Inquiry &amp; Discovery
          </p>

          <h1>Research &amp; Innovation</h1>

          <div className="accent-line" />

          <h2 className="research-hero-subtitle">
            Exploring the Intersection of Technology,
            Science &amp; Society
          </h2>

          <p className="research-hero-description">
            My research interests reflect an
            interdisciplinary approach to understanding
            complex challenges through computer science,
            mathematics, political science, cybersecurity,
            and emerging computational technologies.
          </p>

          <p className="research-hero-description">
            Through academic research, applied technical
            projects, computational analysis, and
            independent exploration, I seek to understand
            how technology can contribute to scientific
            discovery, informed decision-making, and
            secure, resilient systems.
          </p>

          <div className="research-hero-actions">

            <a
              href="#research-collection"
              className="btn btn-primary"
            >
              Explore My Research

              <ArrowRight
                size={18}
                aria-hidden="true"
              />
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
          RESEARCH STATISTICS
      ======================================== */}

      <section
        className="research-statistics"
        aria-label="Research statistics"
      >
        <div className="container">

          <div className="research-stats-grid">

            {statistics.map((statistic) => {
              const Icon = statistic.icon;

              return (
                <div
                  className="research-stat-card"
                  key={statistic.label}
                >
                  <Icon
                    size={28}
                    strokeWidth={1.7}
                    aria-hidden="true"
                  />

                  <span className="research-stat-value">
                    {statistic.value}
                  </span>

                  <span className="research-stat-label">
                    {statistic.label}
                  </span>
                </div>
              );
            })}

          </div>

        </div>
      </section>


      {/* ========================================
          RESEARCH COLLECTION
      ======================================== */}

      <section
        id="research-collection"
        className="research-collection section"
      >
        <div className="container">

          <p className="eyebrow">
            Academic &amp; Applied Investigations
          </p>

          <h2 className="section-title">
            Research Experience
          </h2>

          <div className="accent-line" />

          <p className="section-description">
            Explore my ongoing academic research,
            completed investigations, computational
            projects, cybersecurity case studies, and
            scientific computing training.
          </p>


          {/* Research Collection Summary */}

          <div className="research-collection-summary">

            <span>
              <strong>{ongoingResearch}</strong>{" "}
              ongoing
            </span>

            <span>
              <strong>{completedResearch}</strong>{" "}
              completed
            </span>

            <span>
              <strong>{totalResearch}</strong>{" "}
              total experiences
            </span>

          </div>


          {/* Research Filters */}

          <div className="card research-filter-container">

            <div className="research-filter-heading">

              <div>
                <Filter
                  size={20}
                  aria-hidden="true"
                />

                <h3>Explore Research</h3>
              </div>

              {hasActiveFilters && (
                <button
                  type="button"
                  className="research-reset-button"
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


            {/* Keyword Search */}

            <div className="research-search-group">

              <label htmlFor="research-search">
                Search Research
              </label>

              <div className="research-search-input">

                <Search
                  size={20}
                  aria-hidden="true"
                />

                <input
                  id="research-search"
                  type="search"
                  placeholder="Search topics, technologies, or methodologies..."
                  value={searchQuery}
                  onChange={(event) =>
                    setSearchQuery(event.target.value)
                  }
                />

              </div>

            </div>


            {/* Category and Status Filters */}

            <div className="research-filter-grid">

              <div className="research-filter-group">

                <label htmlFor="research-category">
                  Research Discipline
                </label>

                <select
                  id="research-category"
                  value={activeCategory}
                  onChange={(event) =>
                    setActiveCategory(event.target.value)
                  }
                >

                  {researchCategories.map((category) => (
                    <option
                      key={category}
                      value={category}
                    >
                      {category}
                    </option>
                  ))}

                </select>

              </div>

              <div className="research-filter-group">

                <label htmlFor="research-status">
                  Research Status
                </label>

                <select
                  id="research-status"
                  value={activeStatus}
                  onChange={(event) =>
                    setActiveStatus(event.target.value)
                  }
                >

                  {researchStatuses.map((status) => (
                    <option
                      key={status}
                      value={status}
                    >
                      {status}
                    </option>
                  ))}

                </select>

              </div>

            </div>


            {/* Featured Research Filter */}

            <label className="research-featured-filter">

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

              <span>
                Show featured research only
              </span>

            </label>

          </div>


          {/* Research Results Count */}

          <div
            className="research-results-count"
            role="status"
            aria-live="polite"
          >
            Showing {filteredResearch.length} of{" "}
            {totalResearch} research experiences
          </div>


          {/* Research Cards */}

          {filteredResearch.length > 0 ? (

            <div className="research-card-grid">

              {filteredResearch.map((item) => (
                <ResearchCard
                  key={item.id}
                  research={item}
                />
              ))}

            </div>

          ) : (

            <div className="card research-empty-state">

              <Search
                size={44}
                aria-hidden="true"
              />

              <h3>No Research Found</h3>

              <p>
                No research experiences match your
                current search and filter selections.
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
    RESEARCH METHODOLOGIES
======================================== */}

<section
  id="research-methodologies"
  className="research-methodology-section section"
>
  <div className="container">

    <p className="eyebrow">
      Research Methodologies &amp; Expertise
    </p>

    <h2 className="section-title">
      Computational &amp; Analytical Capabilities
    </h2>

    <div className="accent-line" />

    <p className="section-description">
      My research approach integrates computational,
      mathematical, statistical, and interdisciplinary
      methodologies to investigate complex problems,
      evaluate evidence, and develop meaningful insights.
    </p>


    {/* Methodology Statistics */}

    <div className="research-methodology-stats">

      <div className="card research-methodology-stat">

        <BookOpen
          size={28}
          aria-hidden="true"
        />

        <span className="research-methodology-value">
          {totalMethodologies}
        </span>

        <span className="research-methodology-label">
          Research Methodologies
        </span>

      </div>

      <div className="card research-methodology-stat">

        <Code2
          size={28}
          aria-hidden="true"
        />

        <span className="research-methodology-value">
          {totalResearchTechnologies}
        </span>

        <span className="research-methodology-label">
          Research Tools &amp; Technologies
        </span>

      </div>

      <div className="card research-methodology-stat">

        <Layers
          size={28}
          aria-hidden="true"
        />

        <span className="research-methodology-value">
          {availableMethodologyGroups.length}
        </span>

        <span className="research-methodology-label">
          Methodological Areas
        </span>

      </div>

    </div>


    {/* Methodology Groups */}

    <div className="research-methodology-grid">

      {availableMethodologyGroups.map((group) => {
        const Icon = group.icon;

        return (
          <article
            key={group.id}
            className="card research-methodology-card"
            aria-labelledby={`methodology-${group.id}`}
          >

            <div className="research-methodology-icon">

              <Icon
                size={30}
                strokeWidth={1.7}
                aria-hidden="true"
              />

            </div>

            <h3 id={`methodology-${group.id}`}>
              {group.title}
            </h3>

            <p className="research-methodology-description">
              {group.description}
            </p>

            <ul className="research-methodology-list">

              {group.methodologies.map(
                (methodology) => (
                  <li key={methodology}>

                    <CheckCircle
                      size={17}
                      aria-hidden="true"
                    />

                    <span>{methodology}</span>

                  </li>
                )
              )}

            </ul>

          </article>
        );
      })}

    </div>


    {/* Additional Methodologies */}

    {additionalMethodologies.length > 0 && (
      <div className="card research-additional-methodologies">

        <h3>Additional Research Methodologies</h3>

        <div className="research-tags">

          {additionalMethodologies.map(
            (methodology) => (
              <span
                key={methodology}
                className="research-methodology-tag"
              >
                {methodology}
              </span>
            )
          )}

        </div>

      </div>
    )}


    {/* Research Technologies */}

    <div className="card research-technology-overview">

      <div className="research-technology-heading">

        <Code2
          size={28}
          aria-hidden="true"
        />

        <div>

          <h3>
            Research Tools &amp; Technologies
          </h3>

          <p>
            Programming languages, analytical tools,
            computational technologies, and technical
            domains represented across my research
            experiences and projects.
          </p>

        </div>

      </div>

      <div className="research-tags">

        {researchTechnologies.map((technology) => (
          <span
            key={technology}
            className="research-technology-tag"
          >
            {technology}
          </span>
        ))}

      </div>

    </div>


    {/* Methodology Scope */}

    <p className="research-methodology-note">
      These methodologies and technologies are drawn
      from my academic research, applied technical
      projects, case studies, and scientific computing
      training. They represent practical exposure and
      applied experience rather than formal proficiency
      ratings.
    </p>

  </div>
</section>


      {/* ========================================
    FUTURE RESEARCH INTERESTS
======================================== */}

<section
  id="research-interests"
  className="research-interests-section section"
>
  <div className="container">

    <p className="eyebrow">
      Future Directions
    </p>

    <h2 className="section-title">
      Research Interests
    </h2>

    <div className="accent-line" />

    <p className="section-description">
      My research interests extend across cybersecurity,
      computational science, healthcare technology,
      emerging computing architectures, and
      interdisciplinary applications of technology.
      These areas represent opportunities for future
      investigation, academic development, and
      collaborative research.
    </p>


    {/* Research Interest Cards */}

    <div className="research-interests-grid">

      {researchInterests.map((interest) => {
        const Icon =
          researchInterestIcons[interest.icon] ||
          Telescope;

        return (
          <article
            key={interest.id}
            className="card research-interest-card"
            aria-labelledby={`interest-${interest.id}`}
          >

            <div className="research-interest-icon">

              <Icon
                size={32}
                strokeWidth={1.7}
                aria-hidden="true"
              />

            </div>

            <h3 id={`interest-${interest.id}`}>
              {interest.title}
            </h3>

            <p className="research-interest-description">
              {interest.description}
            </p>

            <div className="research-interest-topics">

              <h4>
                <Target
                  size={18}
                  aria-hidden="true"
                />

                Areas of Interest
              </h4>

              <div className="research-tags">

                {interest.topics.map((topic) => (
                  <span
                    key={topic}
                    className="research-interest-tag"
                  >
                    {topic}
                  </span>
                ))}

              </div>

            </div>

          </article>
        );
      })}

    </div>

    <p className="research-interests-note">
      These topics represent prospective research
      interests and areas for continued academic
      exploration rather than completed investigations
      or published research.
    </p>

  </div>
</section>

{/* ========================================
    GRADUATE RESEARCH ASPIRATIONS
======================================== */}

<section
  id="graduate-research"
  className="graduate-research-section section"
>
  <div className="container">

    <p className="eyebrow">
      Long-Term Academic Vision
    </p>

    <h2 className="section-title">
      Graduate Research Aspirations
    </h2>

    <div className="accent-line" />


    {/* Graduate Research Introduction */}

    <div className="graduate-research-introduction">

      <div className="graduate-research-intro-icon">

        <GraduationCap
          size={44}
          strokeWidth={1.5}
          aria-hidden="true"
        />

      </div>

      <div className="graduate-research-intro-content">

        <h3>
          Advancing Secure &amp; Resilient Technologies
        </h3>

        <p>
          My long-term academic goal is to pursue
          graduate and eventually doctoral studies
          in cybersecurity, with an emphasis on
          interdisciplinary research addressing
          national security, healthcare infrastructure,
          and the protection of sensitive information.
        </p>

        <p>
          My academic background in computer science,
          mathematics, and political science provides
          a foundation for investigating cybersecurity
          challenges from technical, quantitative,
          organizational, and policy perspectives.
        </p>

        <p>
          I am particularly interested in research
          that connects theoretical foundations with
          practical security challenges and contributes
          to the development of secure, reliable,
          and resilient technological systems.
        </p>

      </div>

    </div>


    {/* Primary Graduate Research Priorities */}

    <div className="graduate-research-priorities">

      <h3>
        Primary Graduate Research Directions
      </h3>

      <p>
        Areas I am interested in developing through
        advanced academic study and research.
      </p>

      <div className="graduate-research-grid">

        {graduateResearchPriorities.map((priority) => {
          const Icon = priority.icon;

          return (
            <article
              key={priority.id}
              className="card graduate-research-card"
              aria-labelledby={`graduate-${priority.id}`}
            >

              <div className="graduate-research-card-icon">

                <Icon
                  size={30}
                  strokeWidth={1.7}
                  aria-hidden="true"
                />

              </div>

              <h4 id={`graduate-${priority.id}`}>
                {priority.title}
              </h4>

              <p>{priority.description}</p>

              <ul className="graduate-research-topics">

                {priority.topics.map((topic) => (
                  <li key={topic}>

                    <CheckCircle
                      size={17}
                      aria-hidden="true"
                    />

                    <span>{topic}</span>

                  </li>
                ))}

              </ul>

            </article>
          );
        })}

      </div>

    </div>


    {/* International Academic Development */}

    <div className="card research-international-card">

      <div className="research-international-icon">

        <Globe
          size={36}
          strokeWidth={1.7}
          aria-hidden="true"
        />

      </div>

      <div className="research-international-content">

        <p className="eyebrow">
          International Academic Development
        </p>

        <h3>
          University of Leeds
        </h3>

        <span className="research-international-date">
          United Kingdom | January – May 2027
        </span>

        <p>
          My upcoming international academic experience
          at the University of Leeds will provide an
          opportunity to expand my computational
          knowledge, engage with different academic
          perspectives, and explore advanced
          interdisciplinary methodologies.
        </p>

        <h4>
          Planned Master's-Level Coursework
        </h4>

        <div className="research-coursework-grid">

          <div className="research-coursework-card">

            <Leaf
              size={25}
              aria-hidden="true"
            />

            <div>

              <h5>Bio-Inspired Computing</h5>

              <p>
                Exploring computational approaches
                inspired by biological systems,
                adaptive behavior, and
                nature-inspired optimization.
              </p>

            </div>

          </div>

          <div className="research-coursework-card">

            <Database
              size={25}
              aria-hidden="true"
            />

            <div>

              <h5>
                Data Mining and Text Analytics
              </h5>

              <p>
                Investigating computational
                techniques for discovering patterns,
                extracting information, and analyzing
                structured and unstructured data.
              </p>

            </div>

          </div>

        </div>

        <Link
          to="/education"
          className="research-text-link"
        >
          Explore My Academic Background

          <ArrowRight
            size={17}
            aria-hidden="true"
          />

        </Link>

      </div>

    </div>

  </div>
</section>

      {/* ========================================
          RESEARCH CONNECTIONS
      ======================================== */}

      <section className="research-connections section">
        <div className="container">

          <p className="eyebrow">
            Interdisciplinary Development
          </p>

          <h2 className="section-title">
            Connecting Research &amp; Practice
          </h2>

          <div className="accent-line" />

          <p className="section-description">
            My research interests are supported by
            technical projects, professional experience,
            academic studies, and continuous professional
            development.
          </p>

          <div className="research-connections-grid">

            <article className="card research-connection-card">

              <h3>Technical Projects</h3>

              <p>
                Explore practical implementations of
                artificial intelligence, cybersecurity,
                software engineering, and data analytics.
              </p>

              <Link
                to="/projects"
                className="research-text-link"
              >
                Explore Projects

                <ArrowRight
                  size={17}
                  aria-hidden="true"
                />
              </Link>

            </article>

            <article className="card research-connection-card">

              <h3>Professional Experience</h3>

              <p>
                Discover how my professional roles
                contribute to interdisciplinary research,
                technical development, and analytical
                problem-solving.
              </p>

              <Link
                to="/experience"
                className="research-text-link"
              >
                View Experience

                <ArrowRight
                  size={17}
                  aria-hidden="true"
                />
              </Link>

            </article>

            <article className="card research-connection-card">

              <h3>Academic Background</h3>

              <p>
                Learn about my academic studies in
                computer science, mathematics, political
                science, and international education.
              </p>

              <Link
                to="/education"
                className="research-text-link"
              >
                Explore Education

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
          RESEARCH COLLABORATION CTA
      ======================================== */}

      <section className="research-cta section">
        <div className="container">

          <div className="research-cta-content">

            <p className="eyebrow">
              Research &amp; Collaboration
            </p>

            <h2>
              Advancing Knowledge Through
              Interdisciplinary Research
            </h2>

            <p>
              I am interested in research opportunities,
              graduate studies, and collaborative projects
              that address meaningful challenges in
              cybersecurity, computational science,
              healthcare technology, and national security.
            </p>

            <div className="research-cta-actions">

              <Link
                to="/contact"
                className="btn btn-primary"
              >
                Discuss Research Opportunities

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

    </div>
  );
}