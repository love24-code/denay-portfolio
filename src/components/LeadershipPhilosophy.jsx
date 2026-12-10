import { Link } from "react-router-dom";

import {
  HeartHandshake,
  ShieldCheck,
  Users,
  Compass,
  MessagesSquare,
  TrendingUp,
  GraduationCap,
  Quote,
  Building2,
  Target,
  Award,
  ArrowRight,
  CheckCircle,
  Globe,
  BookOpen,
} from "lucide-react";

import {
  leadership,
  leadershipValues,
  communityEngagement,
} from "../data/leadership";


// ========================================
// LEADERSHIP VALUE ICONS
// ========================================

const valueIcons = {
  service: HeartHandshake,
  accountability: ShieldCheck,
  inclusion: Users,
  resilience: Compass,
  collaboration: MessagesSquare,
  growth: TrendingUp,
};


// ========================================
// COMMUNITY ENGAGEMENT ICONS
// ========================================

const engagementIcons = {
  mentorship: GraduationCap,
  cybersecurity: ShieldCheck,
  service: HeartHandshake,
  inclusion: Users,
};


// ========================================
// LEADERSHIP VALUE CARD
// ========================================

function LeadershipValueCard({ value }) {

  const Icon =
    valueIcons[value.icon] || HeartHandshake;

  return (
    <article className="card leadership-value-card">

      <div className="leadership-value-icon">

        <Icon
          size={30}
          strokeWidth={1.7}
          aria-hidden="true"
        />

      </div>

      <h3>{value.title}</h3>

      <p>{value.description}</p>

    </article>
  );
}


// ========================================
// COMMUNITY ENGAGEMENT CARD
// ========================================

function CommunityEngagementCard({ engagement }) {

  const Icon =
    engagementIcons[engagement.icon] || Users;

  const relatedOrganizations =
    leadership.filter((item) =>
      engagement.organizationIds.includes(
        item.id
      )
    );

  return (
    <article className="card community-engagement-card">

      <div className="community-engagement-header">

        <div className="community-engagement-icon">

          <Icon
            size={30}
            strokeWidth={1.7}
            aria-hidden="true"
          />

        </div>

        <div>

          <span className="community-engagement-count">

            {relatedOrganizations.length}{" "}

            {relatedOrganizations.length === 1
              ? "Related Organization"
              : "Related Organizations"}

          </span>

          <h3>{engagement.title}</h3>

        </div>

      </div>

      <p className="community-engagement-description">

        {engagement.description}

      </p>

      <div className="community-engagement-organizations">

        <h4>

          <Building2
            size={18}
            aria-hidden="true"
          />

          Related Organizations &amp; Programs

        </h4>

        <ul>

          {relatedOrganizations.map((item) => (

            <li key={item.id}>

              <CheckCircle
                size={17}
                aria-hidden="true"
              />

              <span>{item.organization}</span>

            </li>

          ))}

        </ul>

      </div>

    </article>
  );
}


// ========================================
// REUSABLE COMMUNITY STATISTIC
// ========================================

function CommunityStat({
  label,
  value,
  icon: Icon,
}) {

  return (
    <div className="community-stat-card">

      <Icon
        size={28}
        strokeWidth={1.7}
        aria-hidden="true"
      />

      <span className="community-stat-value">

        {value}

      </span>

      <span className="community-stat-label">

        {label}

      </span>

    </div>
  );
}


// ========================================
// MAIN LEADERSHIP PHILOSOPHY COMPONENT
// ========================================

export default function LeadershipPhilosophy() {

  // ========================================
  // DYNAMIC COMMUNITY STATISTICS
  // ========================================

  const participatingOrganizations =
    leadership.filter((item) =>
      communityEngagement.some((engagement) =>
        engagement.organizationIds.includes(
          item.id
        )
      )
    );

  const mentorshipOrganizations =
    leadership.filter((item) =>
      item.category ===
        "Mentorship & Student Development"
    );

  const statistics = [
    {
      label: "Leadership Principles",
      value: leadershipValues.length,
      icon: Target,
    },

    {
      label: "Community Engagement Areas",
      value: communityEngagement.length,
      icon: HeartHandshake,
    },

    {
      label: "Participating Organizations",
      value: participatingOrganizations.length,
      icon: Building2,
    },

    {
      label: "Student Development Programs",
      value: mentorshipOrganizations.length,
      icon: GraduationCap,
    },
  ];


  return (
    <>

      {/* ========================================
          LEADERSHIP PHILOSOPHY
      ======================================== */}

      <section
        id="leadership-philosophy"
        className="leadership-philosophy-section section"
      >

        <div className="container">

          <p className="eyebrow">

            Values, Purpose &amp; Responsibility

          </p>

          <h2 className="section-title">

            My Leadership Philosophy

          </h2>

          <div className="accent-line" />

          <p className="section-description">

            My approach to leadership is centered
            on service, integrity, accountability,
            adaptability, and the belief that
            meaningful leadership involves
            supporting both individuals and
            the organizations they represent.

          </p>


          {/* ========================================
              PERSONAL LEADERSHIP STATEMENT
          ======================================== */}

          <div className="leadership-philosophy-statement">

            <Quote
              size={46}
              strokeWidth={1.5}
              aria-hidden="true"
            />

            <blockquote>

              Leadership is not defined solely
              by the positions we hold, but
              by the responsibility we accept,
              the people we support, and the
              communities we help strengthen.

            </blockquote>

            <p className="leadership-statement-author">

              Denay Stokely

            </p>

            <span className="leadership-statement-caption">

              Personal Leadership Philosophy

            </span>

          </div>


          {/* ========================================
              LEADERSHIP PRINCIPLES
          ======================================== */}

          <div className="leadership-values-heading">

            <h3>Core Leadership Principles</h3>

            <p>

              Six principles that guide my approach
              to organizational responsibilities,
              professional collaboration, and
              community engagement.

            </p>

          </div>

          <div className="leadership-values-grid">

            {leadershipValues.map((value) => (

              <LeadershipValueCard
                key={value.id}
                value={value}
              />

            ))}

          </div>


          {/* ========================================
              LEADERSHIP IN PRACTICE
          ======================================== */}

          <div className="card leadership-practice-card">

            <div className="leadership-practice-header">

              <div className="leadership-practice-icon">

                <Award
                  size={36}
                  strokeWidth={1.7}
                  aria-hidden="true"
                />

              </div>

              <div>

                <p className="eyebrow">

                  Responsibility &amp; Resilience

                </p>

                <h3>Leadership in Practice</h3>

              </div>

            </div>

            <p>

              Serving as chapter president while
              being the only active member of
              my chapter has challenged me to
              approach leadership with independence,
              adaptability, and accountability.

            </p>

            <p>

              Managing responsibilities across
              multiple officer functions while
              balancing academic studies,
              research, professional commitments,
              and involvement in other student
              organizations has strengthened my
              ability to prioritize responsibilities
              and remain committed to organizational
              continuity.

            </p>

            <p>

              These experiences have reinforced
              my belief that leadership requires
              more than a title. It requires
              consistency, ethical decision-making,
              initiative, and a willingness to
              accept responsibility when challenges
              arise.

            </p>

            <div className="leadership-practice-tags">

              {[
                "Accountability",
                "Resilience",
                "Independent Leadership",
                "Adaptability",
                "Organizational Continuity",
                "Time Management",
              ].map((item) => (

                <span
                  key={item}
                  className="leadership-competency-tag"
                >

                  {item}

                </span>

              ))}

            </div>

          </div>

        </div>

      </section>


      {/* ========================================
          COMMUNITY ENGAGEMENT
      ======================================== */}

      <section
        id="community-engagement"
        className="community-engagement-section section"
      >

        <div className="container">

          <p className="eyebrow">

            Mentorship, Service &amp; Community

          </p>

          <h2 className="section-title">

            Community Engagement &amp; Service

          </h2>

          <div className="accent-line" />

          <p className="section-description">

            My community involvement reflects
            a commitment to supporting student
            development, strengthening professional
            communities, and contributing to
            welcoming and collaborative
            university environments.

          </p>


          {/* ========================================
              COMMUNITY ENGAGEMENT STATISTICS
          ======================================== */}

          <div className="community-stats-grid">

            {statistics.map((statistic) => (

              <CommunityStat
                key={statistic.label}
                label={statistic.label}
                value={statistic.value}
                icon={statistic.icon}
              />

            ))}

          </div>


          {/* ========================================
              COMMUNITY ENGAGEMENT AREAS
          ======================================== */}

          <div className="community-engagement-heading">

            <h3>Areas of Community Involvement</h3>

            <p>

              Connecting organizational service,
              student mentorship, STEM development,
              and campus engagement.

            </p>

          </div>

          <div className="community-engagement-grid">

            {communityEngagement.map((engagement) => (

              <CommunityEngagementCard
                key={engagement.id}
                engagement={engagement}
              />

            ))}

          </div>


          {/* ========================================
              MENTORSHIP & STUDENT DEVELOPMENT
          ======================================== */}

          <article className="card leadership-mentorship-card">

            <div className="leadership-mentorship-header">

              <div className="leadership-mentorship-icon">

                <GraduationCap
                  size={36}
                  strokeWidth={1.7}
                  aria-hidden="true"
                />

              </div>

              <div>

                <p className="eyebrow">

                  Supporting Student Success

                </p>

                <h3>

                  Mentorship &amp; Student Development

                </h3>

              </div>

            </div>

            <p>

              Through my experiences as a Peer
              Educator and Orientation Team Leader,
              I have contributed to student
              engagement, peer support, educational
              programming, and the transition
              of incoming students into
              university life.

            </p>

            <p>

              These experiences have strengthened
              my appreciation for mentorship,
              accessible educational opportunities,
              and the importance of creating
              environments where students feel
              supported throughout their academic
              and professional development.

            </p>

            <div className="leadership-mentorship-grid">

              <div className="leadership-mentorship-item">

                <HeartHandshake
                  size={28}
                  aria-hidden="true"
                />

                <h4>Peer Support</h4>

                <p>

                  Supporting students through
                  guidance, communication,
                  and educational engagement.

                </p>

              </div>

              <div className="leadership-mentorship-item">

                <BookOpen
                  size={28}
                  aria-hidden="true"
                />

                <h4>Educational Development</h4>

                <p>

                  Contributing to educational
                  programming and opportunities
                  for student growth.

                </p>

              </div>

              <div className="leadership-mentorship-item">

                <Compass
                  size={28}
                  aria-hidden="true"
                />

                <h4>Student Transition</h4>

                <p>

                  Helping incoming students
                  navigate university resources
                  and campus life.

                </p>

              </div>

              <div className="leadership-mentorship-item">

                <Users
                  size={28}
                  aria-hidden="true"
                />

                <h4>Community Building</h4>

                <p>

                  Contributing to supportive
                  environments that encourage
                  student participation.

                </p>

              </div>

            </div>

            <Link
              to="/experience"
              className="leadership-text-link"
            >

              Explore Related Professional Experience

              <ArrowRight
                size={18}
                aria-hidden="true"
              />

            </Link>

          </article>


          {/* ========================================
              CONTINUED LEADERSHIP DEVELOPMENT
          ======================================== */}

          <div className="leadership-future-development">

            <div className="leadership-future-icon">

              <Globe
                size={46}
                strokeWidth={1.5}
                aria-hidden="true"
              />

            </div>

            <div className="leadership-future-content">

              <p className="eyebrow">

                Looking Forward

              </p>

              <h3>

                Continued Leadership &amp;
                Community Development

              </h3>

              <p>

                As I continue developing as a
                computer scientist, researcher,
                and technical professional,
                I intend to remain engaged in
                mentorship, professional
                organizations, community service,
                and collaborative leadership
                opportunities.

              </p>

              <p>

                My goal is to integrate technical
                expertise with responsible
                leadership, interdisciplinary
                collaboration, and a commitment
                to supporting the development
                of others.

              </p>

              <div className="leadership-future-actions">

                <Link
                  to="/education"
                  className="btn btn-primary"
                >

                  Academic Development

                  <ArrowRight
                    size={18}
                    aria-hidden="true"
                  />

                </Link>

                <Link
                  to="/contact"
                  className="btn btn-secondary"
                >

                  Connect With Me

                </Link>

              </div>

            </div>

          </div>

        </div>

      </section>

    </>
  );
}