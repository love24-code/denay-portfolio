import { Link } from "react-router-dom";

import {
  GraduationCap,
  Code2,
  Calculator,
  Landmark,
  ChartNoAxesCombined,
  Layers,
  Network,
  ShieldCheck,
  HeartPulse,
  Dna,
  Atom,
  Server,
  FlaskConical,
  BookOpen,
  Target,
  Globe,
  ArrowRight,
  Compass,
  CheckCircle,
  Info,
} from "lucide-react";

import {
  academicDisciplines,
  academicConnections,
  graduateAspirations,
} from "../data/education";


// ========================================
// INTERDISCIPLINARY ICON MAPPING
// ========================================

const connectionIcons = {
  code: Code2,
  calculator: Calculator,
  landmark: Landmark,
  chart: ChartNoAxesCombined,
  layers: Layers,
  network: Network,
};


// ========================================
// RESEARCH INTEREST ICON MAPPING
// ========================================

const researchIcons = {
  shield: ShieldCheck,
  heart: HeartPulse,
  dna: Dna,
  atom: Atom,
  server: Server,
  network: Network,
};


// ========================================
// LONG-TERM ACADEMIC OBJECTIVES
// ========================================

const academicObjectives = [
  {
    id: "graduate-education",

    title: "Graduate Education",

    icon: GraduationCap,

    description:
      "Pursue advanced academic education in cybersecurity to strengthen technical knowledge, security research capabilities, and understanding of complex computational systems.",
  },

  {
    id: "research-development",

    title: "Research Development",

    icon: FlaskConical,

    description:
      "Develop advanced research methodologies and investigate emerging cybersecurity challenges involving sensitive information and critical systems.",
  },

  {
    id: "national-security",

    title: "National Security Contributions",

    icon: ShieldCheck,

    description:
      "Apply technical and interdisciplinary knowledge toward the protection of information systems, critical infrastructure, and national security interests.",
  },

  {
    id: "healthcare-security",

    title: "Healthcare & Scientific Security",

    icon: HeartPulse,

    description:
      "Explore cybersecurity and privacy challenges involving healthcare information, biological data, scientific computing, and interconnected healthcare systems.",
  },

  {
    id: "doctoral-research",

    title: "Doctoral Research",

    icon: BookOpen,

    description:
      "Work toward doctoral-level research that contributes to the understanding and advancement of cybersecurity and interdisciplinary security solutions.",
  },

  {
    id: "continuous-learning",

    title: "Continuous Academic Development",

    icon: Globe,

    description:
      "Continue developing technical expertise, international perspectives, interdisciplinary knowledge, and professional research capabilities.",
  },
];


// ========================================
// REUSABLE ASPIRATION STATISTICS CARD
// ========================================

function AspirationStatCard({
  icon: Icon,
  value,
  label,
}) {
  return (
    <div className="aspiration-stat-card">

      <Icon
        size={28}
        aria-hidden="true"
      />

      <span className="aspiration-stat-value">
        {value}
      </span>

      <span className="aspiration-stat-label">
        {label}
      </span>

    </div>
  );
}


// ========================================
// INTERDISCIPLINARY CONNECTION CARD
// ========================================

function AcademicConnectionCard({
  connection,
}) {

  const Icon =
    connectionIcons[connection.icon] ||
    Network;

  return (
    <article className="card academic-connection-card">

      <div className="academic-connection-header">

        <div className="academic-connection-icon">

          <Icon
            size={28}
            aria-hidden="true"
          />

        </div>

        <h3>
          {connection.title}
        </h3>

      </div>


      {/* ASSOCIATED DISCIPLINES */}

      <div className="academic-connection-disciplines">

        {connection.disciplines.map(
          (discipline) => (

            <span
              key={discipline}
              className="academic-discipline-tag"
            >
              {discipline}
            </span>

          )
        )}

      </div>


      <p className="academic-connection-description">
        {connection.description}
      </p>


      {/* INTERDISCIPLINARY APPLICATIONS */}

      <div className="academic-connection-applications">

        <h4>

          <Target
            size={18}
            aria-hidden="true"
          />

          Academic & Research Applications

        </h4>

        <ul className="academic-application-list">

          {connection.applications.map(
            (application) => (

              <li key={application}>

                <CheckCircle
                  size={16}
                  aria-hidden="true"
                />

                <span>
                  {application}
                </span>

              </li>

            )
          )}

        </ul>

      </div>

    </article>
  );
}


// ========================================
// GRADUATE RESEARCH INTEREST CARD
// ========================================

function GraduateResearchCard({
  interest,
}) {

  const Icon =
    researchIcons[interest.icon] ||
    FlaskConical;

  return (
    <article className="card graduate-research-card">

      <div className="graduate-research-icon">

        <Icon
          size={30}
          aria-hidden="true"
        />

      </div>

      <h3>
        {interest.title}
      </h3>

      <p>
        {interest.description}
      </p>

    </article>
  );
}


// ========================================
// ACADEMIC OBJECTIVE CARD
// ========================================

function AcademicObjectiveCard({
  objective,
}) {

  const Icon = objective.icon;

  return (
    <article className="card academic-objective-card">

      <div className="academic-objective-icon">

        <Icon
          size={28}
          aria-hidden="true"
        />

      </div>

      <h3>
        {objective.title}
      </h3>

      <p>
        {objective.description}
      </p>

    </article>
  );
}


// ========================================
// INTERDISCIPLINARY EDUCATION DIAGRAM
// ========================================

function InterdisciplinaryDiagram() {
  return (
    <div className="interdisciplinary-diagram">

      <svg
        viewBox="0 0 360 280"
        role="img"
        aria-labelledby="academic-diagram-title academic-diagram-description"
        className="interdisciplinary-diagram-svg"
      >

        <title id="academic-diagram-title">
          Interdisciplinary Academic Foundation
        </title>

        <desc id="academic-diagram-description">
          Three overlapping circles represent
          computer science, mathematics, and
          political science. Their shared
          intersection represents interdisciplinary
          security research.
        </desc>

        {/* COMPUTER SCIENCE */}

        <circle
          cx="122"
          cy="100"
          r="85"
          fill="#102A23"
          fillOpacity="0.90"
        />

        {/* POLITICAL SCIENCE */}

        <circle
          cx="238"
          cy="100"
          r="85"
          fill="#990000"
          fillOpacity="0.78"
        />

        {/* MATHEMATICS */}

        <circle
          cx="180"
          cy="180"
          r="85"
          fill="#C9A96E"
          fillOpacity="0.88"
        />


        {/* COMPUTER SCIENCE LABEL */}

        <text
          x="94"
          y="73"
          fill="#FFFFFF"
          fontSize="14"
          fontWeight="600"
          textAnchor="middle"
        >
          Computer
        </text>

        <text
          x="94"
          y="91"
          fill="#FFFFFF"
          fontSize="14"
          fontWeight="600"
          textAnchor="middle"
        >
          Science
        </text>


        {/* POLITICAL SCIENCE LABEL */}

        <text
          x="266"
          y="73"
          fill="#FFFFFF"
          fontSize="14"
          fontWeight="600"
          textAnchor="middle"
        >
          Political
        </text>

        <text
          x="266"
          y="91"
          fill="#FFFFFF"
          fontSize="14"
          fontWeight="600"
          textAnchor="middle"
        >
          Science
        </text>


        {/* MATHEMATICS LABEL */}

        <text
          x="180"
          y="232"
          fill="#102A23"
          fontSize="15"
          fontWeight="700"
          textAnchor="middle"
        >
          Mathematics
        </text>


        {/* INTERDISCIPLINARY INTERSECTION */}

        <rect
          x="113"
          y="123"
          width="134"
          height="54"
          rx="10"
          fill="#FFFCF5"
          stroke="#102A23"
          strokeWidth="1.5"
        />

        <text
          x="180"
          y="144"
          fill="#102A23"
          fontSize="12"
          fontWeight="700"
          textAnchor="middle"
        >
          Interdisciplinary
        </text>

        <text
          x="180"
          y="160"
          fill="#102A23"
          fontSize="12"
          fontWeight="700"
          textAnchor="middle"
        >
          Security Research
        </text>

      </svg>

      <p className="interdisciplinary-diagram-caption">
        Conceptual relationship between my
        three academic disciplines.
      </p>

    </div>
  );
}


// ========================================
// MAIN ACADEMIC ASPIRATIONS COMPONENT
// ========================================

export default function AcademicAspirations() {

  const researchInterests =
    graduateAspirations.researchInterests;

  const totalApplications = new Set(
    academicConnections.flatMap(
      (item) => item.applications
    )
  ).size;

  const aspirationStats = [
    {
      icon: Layers,
      value: academicDisciplines.length,
      label: "Academic Disciplines",
    },

    {
      icon: Network,
      value: academicConnections.length,
      label: "Interdisciplinary Connections",
    },

    {
      icon: Target,
      value: totalApplications,
      label: "Academic Application Areas",
    },

    {
      icon: GraduationCap,
      value: graduateAspirations.degreeGoals.length,
      label: "Graduate Education Goals",
    },

    {
      icon: FlaskConical,
      value: researchInterests.length,
      label: "Graduate Research Interests",
    },

    {
      icon: Compass,
      value: academicObjectives.length,
      label: "Long-Term Academic Objectives",
    },
  ];


  return (
    <>

      {/* ========================================
          INTERDISCIPLINARY EDUCATION
      ======================================== */}

      <section
        id="interdisciplinary-education"
        className="interdisciplinary-education-section section"
      >

        <div className="container">

          <p className="eyebrow">
            Connecting Academic Disciplines
          </p>

          <h2 className="section-title">
            Interdisciplinary Education
          </h2>

          <div className="accent-line" />

          <p className="section-description">
            My academic background combines
            technical computing, mathematical
            reasoning, and political science
            to examine complex technological
            challenges from complementary
            perspectives.
          </p>


          {/* INTERDISCIPLINARY STATISTICS */}

          <div className="aspiration-stats-grid">

            {aspirationStats.map((stat) => (

              <AspirationStatCard
                key={stat.label}
                icon={stat.icon}
                value={stat.value}
                label={stat.label}
              />

            ))}

          </div>


          {/* ========================================
              INTERDISCIPLINARY FOUNDATION
          ======================================== */}

          <article className="card interdisciplinary-foundation-card">

            <div className="interdisciplinary-foundation-content">

              <p className="eyebrow">
                Technical, Quantitative &
                Societal Perspectives
              </p>

              <h3>
                An Integrated Academic Foundation
              </h3>

              <p>
                Computer science provides the
                technical foundation for developing,
                analyzing, and securing computational
                systems. Mathematics strengthens
                quantitative reasoning, algorithmic
                understanding, and statistical
                analysis.
              </p>

              <p>
                Political science complements
                these disciplines by providing
                perspectives on governance,
                public policy, political institutions,
                and national security.
              </p>

              <p>
                Together, these disciplines support
                my interest in cybersecurity research
                that considers technical challenges
                alongside their mathematical,
                organizational, and societal
                implications.
              </p>

              <div className="education-tags">

                {academicDisciplines.map(
                  (discipline) => (

                    <span
                      key={discipline.id}
                      className="academic-discipline-tag"
                    >
                      {discipline.title}
                    </span>

                  )
                )}

              </div>

            </div>

            <InterdisciplinaryDiagram />

          </article>


          {/* ========================================
              INTERDISCIPLINARY CONNECTIONS
          ======================================== */}

          <div className="academic-connections-heading">

            <p className="eyebrow">
              Academic Integration & Application
            </p>

            <h3>
              Connections Between My Academic Disciplines
            </h3>

            <p>
              Each academic discipline contributes
              complementary knowledge that supports
              technical problem-solving, research,
              and the analysis of complex systems.
            </p>

          </div>

          <div className="academic-connections-grid">

            {academicConnections.map(
              (connection) => (

                <AcademicConnectionCard
                  key={connection.id}
                  connection={connection}
                />

              )
            )}

          </div>

        </div>

      </section>


      {/* ========================================
          GRADUATE EDUCATION ASPIRATIONS
      ======================================== */}

      <section
        id="graduate-aspirations"
        className="graduate-aspirations-section section"
      >

        <div className="container">

          <p className="eyebrow">
            Advanced Education &
            Long-Term Research Development
          </p>

          <h2 className="section-title">
            Graduate Education & Research Aspirations
          </h2>

          <div className="accent-line" />

          <p className="section-description">
            My long-term academic goals center
            on advanced cybersecurity education,
            interdisciplinary research, and
            the protection of critical
            computational systems.
          </p>


          {/* ========================================
              GRADUATE ASPIRATIONS FEATURE
          ======================================== */}

          <div className="graduate-aspiration-feature">

            <div className="graduate-aspiration-feature-icon">

              <GraduationCap
                size={44}
                aria-hidden="true"
              />

            </div>

            <div className="graduate-aspiration-feature-content">

              <p className="eyebrow">
                Future Academic Direction
              </p>

              <h3>
                Advanced Education in{" "}
                {graduateAspirations.primaryField}
              </h3>

              <p>
                {graduateAspirations.description}
              </p>

              <p>
                My objective is to continue
                developing the technical expertise
                and research capabilities necessary
                to investigate complex cybersecurity
                challenges and contribute to
                meaningful security research.
              </p>

            </div>

          </div>


          {/* ========================================
              GRADUATE EDUCATION PATHWAY
          ======================================== */}

          <div className="graduate-pathway">

            <h3>
              Long-Term Academic Pathway
            </h3>

            <p>
              A proposed academic progression
              supporting continued education
              and research development.
            </p>

            <div className="graduate-pathway-grid">

              <article className="card graduate-pathway-card">

                <span className="graduate-pathway-stage">
                  Academic Foundation
                </span>

                <GraduationCap
                  size={34}
                  aria-hidden="true"
                />

                <h4>
                  Undergraduate Education
                </h4>

                <p>
                  Computer science, mathematics,
                  and political science.
                </p>

              </article>

              <div
                className="graduate-pathway-arrow"
                aria-hidden="true"
              >

                <ArrowRight size={26} />

              </div>

              <article className="card graduate-pathway-card">

                <span className="graduate-pathway-stage">
                  Future Goal
                </span>

                <ShieldCheck
                  size={34}
                  aria-hidden="true"
                />

                <h4>
                  Master's Degree
                </h4>

                <p>
                  Advanced cybersecurity education
                  and research development.
                </p>

              </article>

              <div
                className="graduate-pathway-arrow"
                aria-hidden="true"
              >

                <ArrowRight size={26} />

              </div>

              <article className="card graduate-pathway-card">

                <span className="graduate-pathway-stage">
                  Long-Term Goal
                </span>

                <FlaskConical
                  size={34}
                  aria-hidden="true"
                />

                <h4>
                  Doctoral Research
                </h4>

                <p>
                  Specialized cybersecurity and
                  interdisciplinary security research.
                </p>

              </article>

            </div>

          </div>


          {/* ========================================
              GRADUATE RESEARCH INTERESTS
          ======================================== */}

          <div className="graduate-research-heading">

            <p className="eyebrow">
              Future Research Directions
            </p>

            <h3>
              Graduate Research Interests
            </h3>

            <p>
              Research areas that I am interested
              in exploring through advanced
              academic education and continued
              technical development.
            </p>

          </div>

          <div className="graduate-research-grid">

            {researchInterests.map(
              (interest) => (

                <GraduateResearchCard
                  key={interest.id}
                  interest={interest}
                />

              )
            )}

          </div>


          {/* ========================================
              LONG-TERM ACADEMIC OBJECTIVES
          ======================================== */}

          <div className="academic-objectives-heading">

            <p className="eyebrow">
              Academic Purpose & Professional Growth
            </p>

            <h3>
              Long-Term Academic Objectives
            </h3>

            <p>
              My academic objectives reflect
              a commitment to continued learning,
              cybersecurity research, and
              interdisciplinary development.
            </p>

          </div>

          <div className="academic-objectives-grid">

            {academicObjectives.map(
              (objective) => (

                <AcademicObjectiveCard
                  key={objective.id}
                  objective={objective}
                />

              )
            )}

          </div>


          {/* ACADEMIC ASPIRATIONS NOTE */}

          <div className="graduate-aspirations-note">

            <Info
              size={20}
              aria-hidden="true"
            />

            <p>
              Graduate degrees, doctoral research,
              and future research directions
              represent academic aspirations.
              They do not indicate current
              graduate enrollment, admission,
              completed graduate qualifications,
              or established research results.
            </p>

          </div>


          {/* ========================================
              FUTURE RESEARCH CONNECTION
          ======================================== */}

          <div className="aspiration-application">

            <div className="aspiration-application-icon">

              <FlaskConical
                size={40}
                aria-hidden="true"
              />

            </div>

            <div className="aspiration-application-content">

              <p className="eyebrow">
                Academic Development &
                Meaningful Research
              </p>

              <h3>
                Building Toward Future Contributions
              </h3>

              <p>
                Through continued academic
                development, technical projects,
                professional experience, and
                interdisciplinary research, I
                aim to contribute to the
                advancement of secure computational
                systems and the protection of
                sensitive information.
              </p>

              <p>
                My long-term interests connect
                cybersecurity with national
                security, healthcare, scientific
                computing, and emerging
                technological challenges.
              </p>

              <div className="aspiration-application-actions">

                <Link
                  to="/research"
                  className="btn btn-primary"
                >

                  Explore My Research

                  <ArrowRight
                    size={18}
                    aria-hidden="true"
                  />

                </Link>

                <Link
                  to="/contact"
                  className="btn btn-secondary"
                >
                  Discuss Research Opportunities
                </Link>

              </div>

            </div>

          </div>

        </div>

      </section>

    </>
  );
}