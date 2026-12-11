import { Link } from "react-router-dom";

import {
  Globe,
  GraduationCap,
  Building2,
  MapPin,
  Calendar,
  Brain,
  Network,
  ChartNoAxesCombined,
  Atom,
  Server,
  Cpu,
  FlaskConical,
  BookOpen,
  Compass,
  MessagesSquare,
  Users,
  Target,
  Award,
  CheckCircle,
  ExternalLink,
  ArrowRight,
  Info,
} from "lucide-react";

import {
  education,
  academicCoursework,
  academicEnrichment,
} from "../data/education";


// ========================================
// ADVANCED COURSEWORK ICONS
// ========================================

const advancedCourseworkIcons = {
  network: Network,
  chart: ChartNoAxesCombined,
  brain: Brain,
};


// ========================================
// ENRICHMENT PROGRAM ICONS
// ========================================

const enrichmentIcons = {
  atom: Atom,
  research: FlaskConical,
  computing: Cpu,
};


// ========================================
// INTERNATIONAL DEVELOPMENT AREAS
// ========================================

const internationalDevelopment = [
  {
    id: "global-perspectives",

    title: "Global Perspectives",

    icon: Globe,

    description:
      "Expand my understanding of technology, education, and research through exposure to international academic environments and perspectives.",
  },

  {
    id: "cross-cultural-communication",

    title: "Cross-Cultural Communication",

    icon: MessagesSquare,

    description:
      "Strengthen communication and collaboration through engagement with students and academic communities from diverse cultural backgrounds.",
  },

  {
    id: "advanced-learning",

    title: "Advanced Academic Learning",

    icon: Brain,

    description:
      "Develop advanced computational knowledge through planned master's-level coursework and interdisciplinary academic exploration.",
  },

  {
    id: "adaptability",

    title: "Adaptability & Independence",

    icon: Compass,

    description:
      "Continue developing independence, adaptability, and personal growth through international academic experiences.",
  },

  {
    id: "international-collaboration",

    title: "International Collaboration",

    icon: Users,

    description:
      "Build opportunities for academic collaboration, professional relationships, and engagement with an international learning community.",
  },

  {
    id: "interdisciplinary-research",

    title: "Interdisciplinary Research",

    icon: FlaskConical,

    description:
      "Explore connections between advanced computing, data analysis, biological systems, and future cybersecurity research.",
  },
];


// ========================================
// EMERGING TECHNOLOGY AREAS
// ========================================

const emergingTechnologyAreas = [
  {
    id: "quantum-computing",

    title: "Quantum Computing",

    icon: Atom,

    description:
      "Foundational exposure to emerging quantum computational approaches and their potential scientific applications.",
  },

  {
    id: "supercomputing",

    title: "Supercomputing",

    icon: Server,

    description:
      "Exposure to high-performance computing environments used to support complex computational and scientific problems.",
  },

  {
    id: "computational-simulation",

    title: "Computational Simulation",

    icon: Cpu,

    description:
      "Exploration of computational laboratory activities and simulations used to investigate scientific concepts.",
  },

  {
    id: "scientific-computing",

    title: "Scientific Computing",

    icon: FlaskConical,

    description:
      "Understanding the role of computational technologies in scientific exploration and interdisciplinary research.",
  },
];


// ========================================
// REUSABLE STATISTICS CARD
// ========================================

function EnrichmentStatCard({
  icon: Icon,
  value,
  label,
}) {
  return (
    <div className="enrichment-stat-card">

      <Icon
        size={27}
        aria-hidden="true"
      />

      <span className="enrichment-stat-value">
        {value}
      </span>

      <span className="enrichment-stat-label">
        {label}
      </span>

    </div>
  );
}


// ========================================
// REUSABLE ADVANCED MODULE CARD
// ========================================

function AdvancedModuleCard({ module }) {

  const Icon =
    advancedCourseworkIcons[module.icon] ||
    BookOpen;

  return (
    <article className="card advanced-module-card">

      <div className="advanced-module-header">

        <div className="advanced-module-icon">

          <Icon
            size={27}
            aria-hidden="true"
          />

        </div>

        <div>

          <span className="advanced-module-level">
            {module.level}
          </span>

          <h3>
            {module.title}
          </h3>

        </div>

      </div>

      <span className="advanced-module-status">
        {module.status}
      </span>

      <p className="advanced-module-description">
        {module.description}
      </p>

      <div className="advanced-module-competencies">

        <h4>

          <Target
            size={17}
            aria-hidden="true"
          />

          Anticipated Competencies

        </h4>

        <div className="education-tags">

          {(module.competencies || []).map(
            (competency) => (

              <span
                key={competency}
                className="coursework-anticipated-tag"
              >
                {competency}
              </span>

            )
          )}

        </div>

      </div>

    </article>
  );
}


// ========================================
// INTERNATIONAL DEVELOPMENT CARD
// ========================================

function InternationalDevelopmentCard({
  development,
}) {

  const Icon = development.icon;

  return (
    <article className="card international-development-card">

      <div className="international-development-icon">

        <Icon
          size={28}
          aria-hidden="true"
        />

      </div>

      <h3>
        {development.title}
      </h3>

      <p>
        {development.description}
      </p>

    </article>
  );
}


// ========================================
// EMERGING TECHNOLOGY CARD
// ========================================

function EmergingTechnologyCard({
  technology,
}) {

  const Icon = technology.icon;

  return (
    <article className="card emerging-technology-card">

      <div className="emerging-technology-icon">

        <Icon
          size={28}
          aria-hidden="true"
        />

      </div>

      <h3>
        {technology.title}
      </h3>

      <p>
        {technology.description}
      </p>

    </article>
  );
}


// ========================================
// ACADEMIC ENRICHMENT PROGRAM CARD
// ========================================

function EnrichmentProgramCard({
  program,
}) {

  const Icon =
    enrichmentIcons[program.icon] ||
    GraduationCap;

  return (
    <article className="card enrichment-program-card">

      <div className="enrichment-program-header">

        <div className="enrichment-program-icon">

          <Icon
            size={36}
            aria-hidden="true"
          />

        </div>

        <div className="enrichment-program-header-content">

          <span className="enrichment-program-type">
            {program.type}
          </span>

          <h3>
            {program.title}
          </h3>

          <div className="enrichment-program-organization">

            <Building2
              size={17}
              aria-hidden="true"
            />

            <span>
              {program.organization}
            </span>

          </div>

        </div>

      </div>


      {/* PROGRAM STATUS AND DATE */}

      <div className="enrichment-program-meta">

        <span className="enrichment-program-status">

          <CheckCircle
            size={15}
            aria-hidden="true"
          />

          {program.status}

        </span>

        {program.date && (

          <span className="enrichment-program-date">

            <Calendar
              size={16}
              aria-hidden="true"
            />

            {program.date}

          </span>

        )}

      </div>


      {/* PROGRAM DESCRIPTION */}

      <p className="enrichment-program-description">
        {program.description}
      </p>


      {/* PROGRAM ACTIVITIES */}

      {(program.activities || []).length > 0 && (

        <section className="enrichment-program-activities">

          <h4>

            <BookOpen
              size={19}
              aria-hidden="true"
            />

            Academic Activities

          </h4>

          <ul className="enrichment-activity-list">

            {program.activities.map(
              (activity) => (

                <li key={activity}>

                  <CheckCircle
                    size={17}
                    aria-hidden="true"
                  />

                  <span>
                    {activity}
                  </span>

                </li>

              )
            )}

          </ul>

        </section>

      )}


      {/* PROGRAM COMPETENCIES */}

      {(program.competencies || []).length > 0 && (

        <section className="enrichment-program-competencies">

          <h4>

            <Target
              size={19}
              aria-hidden="true"
            />

            Academic Exposure & Competencies

          </h4>

          <div className="education-tags">

            {program.competencies.map(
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


      {/* OPTIONAL PROGRAM WEBSITE */}

      {program.website && (

        <a
          href={program.website}
          target="_blank"
          rel="noopener noreferrer"
          className="education-text-link"
        >

          Learn More About the Program

          <ExternalLink
            size={16}
            aria-hidden="true"
          />

        </a>

      )}

    </article>
  );
}


// ========================================
// MAIN ACADEMIC ENRICHMENT COMPONENT
// ========================================

export default function AcademicEnrichment() {

  const internationalEducation =
    education.filter(
      (item) =>
        item.type === "International Education"
    );

  const leeds = education.find(
    (item) =>
      item.id === "university-of-leeds"
  );

  const advancedModules =
    academicCoursework.filter(
      (item) =>
        item.institutionId ===
          "university-of-leeds" &&
        item.level === "Master's Level"
    );

  const plannedModules =
    advancedModules.filter(
      (item) =>
        item.status === "Planned"
    );

  const completedPrograms =
    academicEnrichment.filter(
      (item) =>
        item.status === "Completed"
    );


  // ========================================
  // DYNAMIC ACADEMIC STATISTICS
  // ========================================

  const academicCountries = new Set(
    education
      .map((item) =>
        item.location
          ?.split(",")
          .at(-1)
          ?.trim()
      )
      .filter(Boolean)
  ).size;

  const enrichmentStats = [

    {
      icon: Globe,
      value: academicCountries,
      label: "Academic Countries Including Planned Study",
    },

    {
      icon: GraduationCap,
      value: internationalEducation.filter(
        (item) =>
          item.status === "Planned"
      ).length,
      label: "Planned International Programs",
    },

    {
      icon: Brain,
      value: plannedModules.length,
      label: "Planned Advanced Modules",
    },

    {
      icon: Award,
      value: completedPrograms.length,
      label: "Completed Enrichment Programs",
    },

  ];


  return (
    <>

      {/* ========================================
          INTERNATIONAL EDUCATION
      ======================================== */}

      <section
        id="international-education"
        className="international-education-section section"
      >

        <div className="container">

          <p className="eyebrow">
            Global Learning &
            Academic Exploration
          </p>

          <h2 className="section-title">
            International Education
          </h2>

          <div className="accent-line" />

          <p className="section-description">
            International education provides
            opportunities to expand academic
            knowledge, develop global perspectives,
            and explore advanced computational
            topics within a different educational
            environment.
          </p>


          {/* INTERNATIONAL STATISTICS */}

          <div className="enrichment-stats-grid">

            {enrichmentStats.map((stat) => (

              <EnrichmentStatCard
                key={stat.label}
                icon={stat.icon}
                value={stat.value}
                label={stat.label}
              />

            ))}

          </div>


          {/* ========================================
              UNIVERSITY OF LEEDS FEATURE
          ======================================== */}

          {leeds && (

            <article className="card international-feature-card">

              {leeds.image && (

                <div className="international-feature-image">

                  <img
                    src={leeds.image}
                    alt="University of Leeds campus"
                    loading="lazy"
                  />

                </div>

              )}

              <div className="international-feature-content">

                <div className="international-feature-header">

                  <div className="international-feature-icon">

                    <Globe
                      size={38}
                      aria-hidden="true"
                    />

                  </div>

                  <div>

                    <p className="eyebrow">
                      International Academic Experience
                    </p>

                    <h3>
                      {leeds.institution}
                    </h3>

                    <p>
                      {leeds.degree}
                    </p>

                  </div>

                </div>


                {/* INTERNATIONAL LOCATION */}

                <div className="international-feature-meta">

                  <span>

                    <MapPin
                      size={17}
                      aria-hidden="true"
                    />

                    {leeds.location}

                  </span>

                  <span>

                    <Calendar
                      size={17}
                      aria-hidden="true"
                    />

                    {leeds.startDate}
                    {" – "}
                    {leeds.endDate}

                  </span>

                  <span className="education-status education-status-planned">
                    {leeds.status}
                  </span>

                </div>


                <p className="international-feature-description">
                  {leeds.description}
                </p>

                <p>
                  Having experienced international
                  environments while growing up,
                  I value opportunities to engage
                  with different cultures and
                  perspectives. Studying abroad
                  represents an opportunity to
                  continue that development through
                  advanced academic learning,
                  independence, and international
                  collaboration.
                </p>

                <p>
                  My planned academic experience
                  at Leeds will complement my
                  undergraduate computer science
                  education while introducing
                  additional perspectives in
                  computational intelligence,
                  data analysis, and interdisciplinary
                  computing.
                </p>


                {/* INTERNATIONAL STUDY HIGHLIGHTS */}

                <div className="international-feature-highlights">

                  <h4>

                    <GraduationCap
                      size={20}
                      aria-hidden="true"
                    />

                    Planned Academic Highlights

                  </h4>

                  <ul className="enrichment-activity-list">

                    {leeds.academicHighlights.map(
                      (highlight) => (

                        <li key={highlight}>

                          <CheckCircle
                            size={17}
                            aria-hidden="true"
                          />

                          <span>
                            {highlight}
                          </span>

                        </li>

                      )
                    )}

                  </ul>

                </div>


                {/* UNIVERSITY WEBSITE */}

                {leeds.website && (

                  <a
                    href={leeds.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                  >

                    Explore University of Leeds

                    <ExternalLink
                      size={17}
                      aria-hidden="true"
                    />

                  </a>

                )}

              </div>

            </article>

          )}


          {/* ========================================
              ADVANCED INTERNATIONAL COURSEWORK
          ======================================== */}

          <div className="advanced-coursework-heading">

            <p className="eyebrow">
              Advanced Computing & Research
            </p>

            <h3>
              Planned Master's-Level Coursework
            </h3>

            <p>
              Advanced academic modules intended
              to complement my undergraduate
              education and expand my computational
              and interdisciplinary knowledge.
            </p>

          </div>

          <div className="advanced-module-grid">

            {advancedModules.map((module) => (

              <AdvancedModuleCard
                key={module.id}
                module={module}
              />

            ))}

          </div>


          {/* PLANNED COURSEWORK DISCLAIMER */}

          <div className="international-study-note">

            <Info
              size={20}
              aria-hidden="true"
            />

            <p>
              The University of Leeds experience
              and associated master's-level modules
              are planned international coursework.
              Module enrollment, academic dates,
              and completion remain subject to
              final confirmation. These modules
              do not represent enrollment in
              a master's degree program.
            </p>

          </div>


          {/* ========================================
              INTERNATIONAL DEVELOPMENT AREAS
          ======================================== */}

          <div className="international-development-heading">

            <p className="eyebrow">
              Global Academic & Personal Development
            </p>

            <h3>
              International Academic Development
            </h3>

            <p>
              Academic development extends beyond
              technical knowledge to include
              adaptability, cultural awareness,
              collaboration, and global perspectives.
            </p>

          </div>

          <div className="international-development-grid">

            {internationalDevelopment.map(
              (development) => (

                <InternationalDevelopmentCard
                  key={development.id}
                  development={development}
                />

              )
            )}

          </div>

        </div>

      </section>


      {/* ========================================
          ACADEMIC ENRICHMENT PROGRAMS
      ======================================== */}

      <section
        id="academic-enrichment"
        className="academic-enrichment-section section"
      >

        <div className="container">

          <p className="eyebrow">
            Scientific Computing &
            Emerging Technologies
          </p>

          <h2 className="section-title">
            Academic Enrichment
          </h2>

          <div className="accent-line" />

          <p className="section-description">
            Academic enrichment programs provide
            opportunities to explore emerging
            technologies, scientific computing,
            and research topics beyond traditional
            university coursework.
          </p>


          {/* ENRICHMENT PROGRAM COLLECTION */}

          <div className="enrichment-program-grid">

            {academicEnrichment.map((program) => (

              <EnrichmentProgramCard
                key={program.id}
                program={program}
              />

            ))}

          </div>


          {/* ========================================
              EMERGING TECHNOLOGY EXPOSURE
          ======================================== */}

          <div className="emerging-technology-heading">

            <p className="eyebrow">
              Scientific & Computational Exploration
            </p>

            <h3>
              Emerging Technology Exposure
            </h3>

            <p>
              The Quantum Computing Summer Bridge
              Program introduced computational
              technologies that continue to
              inform my academic curiosity and
              interdisciplinary research interests.
            </p>

          </div>

          <div className="emerging-technology-grid">

            {emergingTechnologyAreas.map(
              (technology) => (

                <EmergingTechnologyCard
                  key={technology.id}
                  technology={technology}
                />

              )
            )}

          </div>


          {/* ========================================
              CONNECTION TO FUTURE RESEARCH
          ======================================== */}

          <article className="card enrichment-research-card">

            <div className="enrichment-research-header">

              <div className="enrichment-research-icon">

                <FlaskConical
                  size={34}
                  aria-hidden="true"
                />

              </div>

              <div>

                <p className="eyebrow">
                  Academic Exploration &
                  Research Development
                </p>

                <h3>
                  Connecting Emerging Technologies
                  with Cybersecurity
                </h3>

              </div>

            </div>

            <p>
              My exposure to quantum computing
              and scientific computing has
              encouraged further interest in
              emerging computational technologies
              and their potential implications
              for cybersecurity, cryptography,
              and interdisciplinary research.
            </p>

            <p>
              Combined with my undergraduate
              computer science education and
              planned advanced international
              coursework, these experiences
              provide opportunities to explore
              future research involving secure
              computational systems, scientific
              information, and emerging
              security challenges.
            </p>

            <div className="education-tags">

              {[
                "Quantum Computing",
                "Cryptography",
                "Cybersecurity Research",
                "Scientific Computing",
                "Emerging Technologies",
                "Interdisciplinary Research",
              ].map((item) => (

                <span
                  key={item}
                  className="education-research-tag"
                >
                  {item}
                </span>

              ))}

            </div>

            <Link
              to="/research"
              className="education-text-link"
            >

              Explore My Research Interests

              <ArrowRight
                size={17}
                aria-hidden="true"
              />

            </Link>

          </article>


          {/* ========================================
              ACADEMIC ENRICHMENT APPLICATION
          ======================================== */}

          <div className="enrichment-application">

            <div className="enrichment-application-icon">

              <Globe
                size={40}
                aria-hidden="true"
              />

            </div>

            <div className="enrichment-application-content">

              <p className="eyebrow">
                Continuous Learning &
                Global Academic Development
              </p>

              <h3>
                Expanding Academic Horizons
              </h3>

              <p>
                My academic development extends
                beyond traditional coursework
                through international education,
                scientific exploration, technical
                training, and research experiences.
              </p>

              <p>
                These opportunities contribute
                to my long-term goal of developing
                interdisciplinary knowledge and
                applying computational approaches
                to meaningful technological
                and security challenges.
              </p>

              <div className="enrichment-application-actions">

                <Link
                  to="/research"
                  className="btn btn-primary"
                >

                  Explore Research

                  <ArrowRight
                    size={18}
                    aria-hidden="true"
                  />

                </Link>

                <Link
                  to="/certifications"
                  className="btn btn-secondary"
                >

                  Professional Development

                </Link>

              </div>

            </div>

          </div>

        </div>

      </section>

    </>
  );
}