import { Link } from "react-router-dom";

import {
  Award,
  Wallet,
  ClipboardList,
  MessagesSquare,
  GraduationCap,
  HeartHandshake,
  Users,
  Target,
  Building2,
  TrendingUp,
  Layers,
  CheckCircle,
  ShieldCheck,
  ArrowRight,
  Info,
} from "lucide-react";

import {
  leadership,
  leadershipPositions,
  leadershipCompetencies,
  leadershipFocusAreas,
  leadershipImpactAreas,
} from "../data/leadership";


// ========================================
// LEADERSHIP COMPETENCY GROUPS
// ========================================

const competencyGroups = [
  {
    id: "executive-leadership",

    title: "Executive & Strategic Leadership",

    icon: Award,

    description:
      "Leading organizations, making responsible decisions, managing competing priorities, and maintaining organizational continuity.",

    competencies: [
      "Executive Leadership",
      "Strategic Planning",
      "Decision Making",
      "Time Management",
      "Adaptability",
      "Independent Leadership",
    ],
  },

  {
    id: "financial-governance",

    title: "Financial Stewardship & Governance",

    icon: Wallet,

    description:
      "Supporting responsible financial management, organizational transparency, and internal accountability.",

    competencies: [
      "Financial Accountability",
      "Internal Audit",
      "Financial Management",
      "Budget Planning",
      "Financial Stewardship",
      "Accountability",
    ],
  },

  {
    id: "organizational-management",

    title: "Organizational & Administrative Management",

    icon: ClipboardList,

    description:
      "Maintaining organizational operations, administrative processes, documentation, and coordinated responsibilities.",

    competencies: [
      "Organizational Management",
      "Administrative Management",
      "Recordkeeping",
    ],
  },

  {
    id: "communication-collaboration",

    title: "Communication & Collaboration",

    icon: MessagesSquare,

    description:
      "Building professional relationships, communicating effectively, representing organizations, and collaborating toward shared goals.",

    competencies: [
      "Public Representation",
      "Professional Communication",
      "Technical Communication",
      "Interpersonal Communication",
      "Public Speaking",
      "Team Collaboration",
      "Relationship Building",
    ],
  },

  {
    id: "mentorship-development",

    title: "Mentorship & Student Development",

    icon: GraduationCap,

    description:
      "Supporting student success through peer guidance, educational engagement, advocacy, and leadership development.",

    competencies: [
      "Mentorship",
      "Peer Education",
      "Student Advocacy",
      "Student Development",
      "Peer Leadership",
    ],
  },

  {
    id: "community-service",

    title: "Community Engagement & Service",

    icon: HeartHandshake,

    description:
      "Contributing to supportive communities through inclusive leadership, event coordination, and meaningful engagement.",

    competencies: [
      "Community Engagement",
      "Inclusive Leadership",
      "Event Facilitation",
      "Event Planning",
    ],
  },
];


// ========================================
// ORGANIZATIONAL IMPACT THEMES
// ========================================

const impactThemes = [
  {
    id: "organizational-continuity",

    title: "Organizational Continuity",

    icon: Building2,

    description:
      "Supporting organizational operations, administrative responsibilities, and continuity across leadership transitions and changing circumstances.",

    organizationIds: [
      "delta-sigma-theta",
      "nsbe",
      "cybersecurity-club",
    ],
  },

  {
    id: "financial-accountability",

    title: "Financial Accountability",

    icon: ShieldCheck,

    description:
      "Promoting responsible financial stewardship, documentation, internal oversight, and organizational accountability.",

    organizationIds: [
      "delta-sigma-theta",
      "nsbe",
    ],
  },

  {
    id: "student-success",

    title: "Student Success & Development",

    icon: GraduationCap,

    description:
      "Supporting students through peer education, mentorship, university transition experiences, and educational engagement.",

    organizationIds: [
      "black-student-center",
      "orientation-team-leader",
    ],
  },

  {
    id: "stem-community",

    title: "STEM Community Development",

    icon: Users,

    description:
      "Contributing to professional and technical communities focused on collaborative learning, cybersecurity education, and STEM development.",

    organizationIds: [
      "nsbe",
      "cybersecurity-club",
    ],
  },

  {
    id: "community-representation",

    title: "Community Representation",

    icon: HeartHandshake,

    description:
      "Representing organizations, strengthening community relationships, and contributing to student-centered campus environments.",

    organizationIds: [
      "delta-sigma-theta",
      "black-student-center",
      "orientation-team-leader",
    ],
  },
];


// ========================================
// REUSABLE STATISTIC CARD
// ========================================

function LeadershipCompetencyStat({
  label,
  value,
  icon: Icon,
}) {

  return (
    <div className="leadership-competency-stat">

      <Icon
        size={28}
        strokeWidth={1.7}
        aria-hidden="true"
      />

      <span className="leadership-competency-stat-value">

        {value}

      </span>

      <span className="leadership-competency-stat-label">

        {label}

      </span>

    </div>
  );
}


// ========================================
// COMPETENCY GROUP CARD
// ========================================

function CompetencyGroupCard({ group }) {

  const Icon = group.icon;

  const availableCompetencies =
    group.competencies.filter(
      (competency) =>
        leadershipCompetencies.includes(competency)
    );

  const relatedOrganizations =
    leadership.filter((item) =>
      item.competencies.some(
        (competency) =>
          availableCompetencies.includes(
            competency
          )
      )
    );

  return (
    <article className="card leadership-competency-group-card">

      <div className="leadership-competency-group-header">

        <div className="leadership-competency-group-icon">

          <Icon
            size={28}
            strokeWidth={1.7}
            aria-hidden="true"
          />

        </div>

        <div>

          <span className="leadership-competency-group-count">

            {availableCompetencies.length} Competencies

          </span>

          <h3>{group.title}</h3>

        </div>

      </div>

      <p className="leadership-competency-group-description">

        {group.description}

      </p>

      <div className="leadership-competency-group-tags">

        {availableCompetencies.map(
          (competency) => (

            <span
              key={competency}
              className="leadership-competency-tag"
            >

              {competency}

            </span>

          )
        )}

      </div>

      <div className="leadership-competency-organizations">

        <h4>

          <Building2
            size={18}
            aria-hidden="true"
          />

          Related Organizations

        </h4>

        <ul>

          {relatedOrganizations.map(
            (item) => (

              <li key={item.id}>

                <CheckCircle
                  size={16}
                  aria-hidden="true"
                />

                <span>{item.organization}</span>

              </li>

            )
          )}

        </ul>

      </div>

    </article>
  );
}


// ========================================
// ORGANIZATIONAL IMPACT CARD
// ========================================

function ImpactThemeCard({ theme }) {

  const Icon = theme.icon;

  const relatedOrganizations =
    leadership.filter(
      (item) =>
        theme.organizationIds.includes(item.id)
    );

  return (
    <article className="card leadership-impact-theme-card">

      <div className="leadership-impact-theme-icon">

        <Icon
          size={30}
          strokeWidth={1.7}
          aria-hidden="true"
        />

      </div>

      <h3>{theme.title}</h3>

      <p>{theme.description}</p>

      <div className="leadership-impact-theme-organizations">

        <h4>Supporting Organizations</h4>

        <ul>

          {relatedOrganizations.map(
            (item) => (

              <li key={item.id}>

                <CheckCircle
                  size={16}
                  aria-hidden="true"
                />

                <span>{item.organization}</span>

              </li>

            )
          )}

        </ul>

      </div>

    </article>
  );
}


// ========================================
// MAIN LEADERSHIP COMPETENCIES COMPONENT
// ========================================

export default function LeadershipCompetencies() {

  const categorizedCompetencies = [
    ...new Set(
      competencyGroups.flatMap(
        (group) =>
          group.competencies.filter(
            (competency) =>
              leadershipCompetencies.includes(
                competency
              )
          )
      )
    ),
  ];

  const uncategorizedCompetencies =
    leadershipCompetencies.filter(
      (competency) =>
        !categorizedCompetencies.includes(
          competency
        )
    );

  const statistics = [
    {
      label: "Leadership Competencies",
      value: leadershipCompetencies.length,
      icon: Target,
    },

    {
      label: "Competency Groups",
      value: competencyGroups.length,
      icon: Layers,
    },

    {
      label: "Leadership Focus Areas",
      value: leadershipFocusAreas.length,
      icon: Award,
    },

    {
      label: "Organizational Impact Areas",
      value: leadershipImpactAreas.length,
      icon: TrendingUp,
    },
  ];


  // ========================================
  // POSITION DISTRIBUTION
  // ========================================

  const positionDistribution =
    leadership.map((item) => ({

      id: item.id,

      organization: item.organization,

      brand: item.brand,

      count: item.positions.length,

      percentage:
        leadershipPositions.length > 0
          ? (
              item.positions.length /
              leadershipPositions.length
            ) * 100
          : 0,

    }));


  return (
    <section
      id="leadership-competencies"
      className="leadership-competencies-section section"
    >

      <div className="container">

        <p className="eyebrow">

          Professional Capabilities &amp; Organizational Service

        </p>

        <h2 className="section-title">

          Leadership Competencies &amp; Organizational Impact

        </h2>

        <div className="accent-line" />

        <p className="section-description">

          My leadership experiences have developed
          transferable capabilities across executive
          management, financial stewardship,
          organizational administration, communication,
          mentorship, and community engagement.

        </p>


        {/* ========================================
            LEADERSHIP COMPETENCY STATISTICS
        ======================================== */}

        <div className="leadership-competency-stats-grid">

          {statistics.map((statistic) => (

            <LeadershipCompetencyStat
              key={statistic.label}
              label={statistic.label}
              value={statistic.value}
              icon={statistic.icon}
            />

          ))}

        </div>


        {/* ========================================
            LEADERSHIP COMPETENCY GROUPS
        ======================================== */}

        <div className="leadership-competency-groups-heading">

          <h3>Core Leadership Competency Areas</h3>

          <p>

            Leadership capabilities developed
            through organizational responsibilities,
            student engagement, and professional
            collaboration.

          </p>

        </div>

        <div className="leadership-competency-groups-grid">

          {competencyGroups.map((group) => (

            <CompetencyGroupCard
              key={group.id}
              group={group}
            />

          ))}

        </div>


        {/* ========================================
            ADDITIONAL COMPETENCIES
        ======================================== */}

        {uncategorizedCompetencies.length > 0 && (

          <article className="card leadership-uncategorized-card">

            <h3>Additional Leadership Competencies</h3>

            <div className="leadership-tags">

              {uncategorizedCompetencies.map(
                (competency) => (

                  <span
                    key={competency}
                    className="leadership-competency-tag"
                  >

                    {competency}

                  </span>

                )
              )}

            </div>

          </article>

        )}


        {/* ========================================
            CONSOLIDATED LEADERSHIP FOCUS AREAS
        ======================================== */}

        <article className="card leadership-consolidated-focus-card">

          <div className="leadership-panel-heading">

            <Target
              size={28}
              strokeWidth={1.7}
              aria-hidden="true"
            />

            <div>

              <h3>Leadership Focus Areas</h3>

              <p>

                Consolidated areas of organizational
                involvement and professional
                leadership development.

              </p>

            </div>

          </div>

          <div className="leadership-consolidated-tags">

            {leadershipFocusAreas.map((area) => (

              <span
                key={area}
                className="leadership-focus-tag"
              >

                {area}

              </span>

            ))}

          </div>

        </article>


        {/* ========================================
            LEADERSHIP POSITION DISTRIBUTION
        ======================================== */}

        <article className="card leadership-distribution-card">

          <div className="leadership-panel-heading">

            <Users
              size={28}
              strokeWidth={1.7}
              aria-hidden="true"
            />

            <div>

              <h3>Leadership Position Distribution</h3>

              <p>

                Distribution of leadership positions
                across organizations and university
                programs.

              </p>

            </div>

          </div>

          <div className="leadership-distribution-list">

            {positionDistribution.map((item) => (

              <div
                key={item.id}
                className="leadership-distribution-item"
              >

                <div className="leadership-distribution-label">

                  <span>{item.organization}</span>

                  <strong>

                    {item.count}{" "}

                    {item.count === 1
                      ? "Position"
                      : "Positions"}

                    {" · "}

                    {item.percentage.toFixed(1)}%

                  </strong>

                </div>

                <div
                  className="leadership-distribution-track"
                  role="meter"
                  aria-label={`${item.organization} share of leadership positions`}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={
                    Number(item.percentage.toFixed(1))
                  }
                >

                  <div
                    className={[
                      "leadership-distribution-fill",
                      item.brand === "delta"
                        ? "leadership-distribution-delta"
                        : "",
                    ].filter(Boolean).join(" ")}
                    style={{
                      width: `${item.percentage}%`,
                    }}
                  />

                </div>

              </div>

            ))}

          </div>

          <div className="leadership-distribution-total">

            <span>Total Leadership Positions</span>

            <strong>{leadershipPositions.length}</strong>

          </div>

        </article>


        {/* ========================================
            ORGANIZATIONAL IMPACT THEMES
        ======================================== */}

        <div className="leadership-impact-heading">

          <p className="eyebrow">

            Contributions Beyond Individual Positions

          </p>

          <h3>Organizational Impact</h3>

          <p>

            The following areas reflect the
            organizational responsibilities and
            community contributions represented
            throughout my leadership experiences.

          </p>

        </div>

        <div className="leadership-impact-themes-grid">

          {impactThemes.map((theme) => (

            <ImpactThemeCard
              key={theme.id}
              theme={theme}
            />

          ))}

        </div>


        {/* ========================================
            CONSOLIDATED IMPACT AREAS
        ======================================== */}

        <article className="card leadership-consolidated-impact-card">

          <div className="leadership-panel-heading">

            <TrendingUp
              size={28}
              strokeWidth={1.7}
              aria-hidden="true"
            />

            <div>

              <h3>Organizational Impact Areas</h3>

              <p>

                Areas of contribution represented
                across leadership positions,
                organizational responsibilities,
                and community involvement.

              </p>

            </div>

          </div>

          <div className="leadership-consolidated-tags">

            {leadershipImpactAreas.map((area) => (

              <span
                key={area}
                className="leadership-impact-tag"
              >

                {area}

              </span>

            ))}

          </div>

          <div className="leadership-impact-note">

            <Info
              size={20}
              aria-hidden="true"
            />

            <p>

              These impact areas describe the scope
              of my organizational contributions.
              They are not quantitative measures
              of organizational performance or
              independently evaluated outcomes.

            </p>

          </div>

        </article>


        {/* ========================================
            PROFESSIONAL APPLICATION
        ======================================== */}

        <div className="leadership-professional-application">

          <div className="leadership-application-icon">

            <Award
              size={44}
              strokeWidth={1.5}
              aria-hidden="true"
            />

          </div>

          <div className="leadership-application-content">

            <p className="eyebrow">

              Transferable Professional Capabilities

            </p>

            <h3>

              Applying Leadership Beyond
              Organizational Roles

            </h3>

            <p>

              Leadership extends beyond holding
              organizational positions. The ability
              to communicate effectively, manage
              responsibilities, make informed
              decisions, and collaborate across
              diverse teams is equally important
              in technical and professional
              environments.

            </p>

            <p>

              These capabilities complement my
              development in computer science,
              cybersecurity, artificial intelligence,
              interdisciplinary research, and
              software engineering.

            </p>

            <div className="leadership-application-actions">

              <Link
                to="/experience"
                className="btn btn-primary"
              >

                Explore Professional Experience

                <ArrowRight
                  size={18}
                  aria-hidden="true"
                />

              </Link>

              <Link
                to="/projects"
                className="btn btn-secondary"
              >

                Explore Technical Projects

              </Link>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}