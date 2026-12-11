import { useState } from "react";
import { Link } from "react-router-dom";

import {
  Code2,
  ShieldCheck,
  Brain,
  ChartNoAxesCombined,
  FlaskConical,
  GraduationCap,
  BriefcaseBusiness,
  Building2,
  Users,
  Target,
  Layers,
  Filter,
  ArrowRight,
  CheckCircle,
  Globe,
  MessageSquare,
} from "lucide-react";

import {
  professionalOpportunities,
  engagementTypes,
  opportunityCategories,
  professionalFocusAreas,
} from "../data/contact";


// ======================================================
// Opportunity Icons
// ======================================================

const opportunityIcons = {
  code: Code2,
  shield: ShieldCheck,
  brain: Brain,
  chart: ChartNoAxesCombined,
  research: FlaskConical,
  education: GraduationCap,
  briefcase: BriefcaseBusiness,
  building: Building2,
  users: Users,
};


// ======================================================
// Opportunity Statistics Card
// ======================================================

function OpportunityStatCard({
  icon: Icon,
  value,
  label,
}) {
  return (
    <div className="contact-opportunity-stat">

      <Icon
        size={28}
        aria-hidden="true"
      />

      <span className="contact-opportunity-stat-value">
        {value}
      </span>

      <span className="contact-opportunity-stat-label">
        {label}
      </span>

    </div>
  );
}


// ======================================================
// Professional Opportunity Card
// ======================================================

function OpportunityCard({ opportunity }) {
  const Icon =
    opportunityIcons[opportunity.icon] || Target;

  return (
    <article
      className="card contact-opportunity-card"
      aria-labelledby={`opportunity-${opportunity.id}`}
    >

      {/* Opportunity Header */}

      <div className="contact-opportunity-header">

        <div className="contact-opportunity-icon">

          <Icon
            size={28}
            aria-hidden="true"
          />

        </div>

        <div className="contact-opportunity-heading">

          <span className="contact-opportunity-category">
            {opportunity.category}
          </span>

          <h3 id={`opportunity-${opportunity.id}`}>
            {opportunity.title}
          </h3>

        </div>

      </div>


      {/* Opportunity Description */}

      <p className="contact-opportunity-description">
        {opportunity.description}
      </p>


      {/* Focus Areas */}

      <div className="contact-opportunity-focus">

        <h4>

          <Target
            size={18}
            aria-hidden="true"
          />

          Areas of Interest

        </h4>

        <div className="contact-tags">

          {opportunity.focusAreas.map((area) => (

            <span
              key={area}
              className="contact-focus-tag"
            >
              {area}
            </span>

          ))}

        </div>

      </div>


      {/* Related Portfolio Page */}

      {opportunity.relatedPage && (

        <div className="contact-opportunity-footer">

          <Link
            to={opportunity.relatedPage}
            className="contact-text-link"
          >

            Explore Related Work

            <ArrowRight
              size={17}
              aria-hidden="true"
            />

          </Link>

        </div>

      )}

    </article>
  );
}


// ======================================================
// Professional Engagement Card
// ======================================================

function EngagementCard({ engagement }) {
  const Icon =
    opportunityIcons[engagement.icon] || Users;

  return (
    <article
      className="card contact-engagement-card"
      aria-labelledby={`engagement-${engagement.id}`}
    >

      <div className="contact-engagement-icon">

        <Icon
          size={26}
          aria-hidden="true"
        />

      </div>

      <h3 id={`engagement-${engagement.id}`}>
        {engagement.title}
      </h3>

      <p>{engagement.description}</p>

    </article>
  );
}


// ======================================================
// Main Contact Opportunities Component
// ======================================================

export default function ContactOpportunities() {

  const [activeCategory, setActiveCategory] =
    useState("All Opportunities");


  // ====================================================
  // Derived Statistics
  // ====================================================

  const technicalCount =
    professionalOpportunities.filter(
      (opportunity) =>
        opportunity.category ===
        "Technical Opportunities"
    ).length;

  const academicCount =
    professionalOpportunities.filter(
      (opportunity) =>
        opportunity.category ===
        "Research & Academic Opportunities"
    ).length;


  // ====================================================
  // Opportunity Filtering
  // ====================================================

  const filteredOpportunities =
    professionalOpportunities.filter(
      (opportunity) =>
        activeCategory === "All Opportunities" ||
        opportunity.category === activeCategory
    );


  return (
    <>

      {/* ============================================= */}
      {/* Professional Opportunities                    */}
      {/* ============================================= */}

      <section
        id="professional-opportunities"
        className="contact-opportunities-section section"
      >

        <div className="container">

          <span className="eyebrow">
            Career & Collaboration
          </span>

          <h2 className="section-title">
            Professional Opportunities
          </h2>

          <div className="accent-line" />

          <p className="section-description">
            I welcome opportunities that combine
            technical innovation, interdisciplinary
            research, professional development, and
            meaningful contributions to organizations
            and communities.
          </p>


          {/* Opportunity Statistics */}

          <div className="contact-opportunity-stats-grid">

            <OpportunityStatCard
              icon={Layers}
              value={professionalOpportunities.length}
              label="Professional Fields"
            />

            <OpportunityStatCard
              icon={Code2}
              value={technicalCount}
              label="Technical Fields"
            />

            <OpportunityStatCard
              icon={GraduationCap}
              value={academicCount}
              label="Research & Academic Fields"
            />

            <OpportunityStatCard
              icon={Target}
              value={professionalFocusAreas.length}
              label="Areas of Interest"
            />

          </div>


          {/* Opportunity Filters */}

          <div className="card contact-opportunity-filter">

            <div className="contact-opportunity-filter-heading">

              <Filter
                size={21}
                aria-hidden="true"
              />

              <h3>Explore Opportunities</h3>

            </div>

            <div
              className="contact-opportunity-filter-buttons"
              role="group"
              aria-label="Filter professional opportunities"
            >

              {opportunityCategories.map((category) => (

                <button
                  key={category}
                  type="button"
                  className={[
                    "contact-opportunity-filter-button",
                    activeCategory === category
                      ? "active"
                      : "",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                  aria-pressed={
                    activeCategory === category
                  }
                  onClick={() =>
                    setActiveCategory(category)
                  }
                >

                  {category}

                </button>

              ))}

            </div>

          </div>


          {/* Filter Results */}

          <p
            className="contact-opportunity-results"
            role="status"
          >

            Showing{" "}

            <strong>
              {filteredOpportunities.length}
            </strong>

            {" "}of{" "}

            <strong>
              {professionalOpportunities.length}
            </strong>

            {" "}professional opportunity areas.

          </p>


          {/* Opportunity Cards */}

          <div className="contact-opportunity-grid">

            {filteredOpportunities.map((opportunity) => (

              <OpportunityCard
                key={opportunity.id}
                opportunity={opportunity}
              />

            ))}

          </div>

        </div>

      </section>


      {/* ============================================= */}
      {/* Professional Engagement                       */}
      {/* ============================================= */}

      <section
        id="professional-engagement"
        className="contact-engagement-section section"
      >

        <div className="container">

          <span className="eyebrow">
            Building Meaningful Connections
          </span>

          <h2 className="section-title">
            Ways We Can Work Together
          </h2>

          <div className="accent-line" />

          <p className="section-description">
            I value opportunities to collaborate with
            individuals, organizations, and academic
            institutions that encourage innovation,
            knowledge sharing, and continued growth.
          </p>

          <div className="contact-engagement-grid">

            {engagementTypes.map((engagement) => (

              <EngagementCard
                key={engagement.id}
                engagement={engagement}
              />

            ))}

          </div>

        </div>

      </section>


      {/* ============================================= */}
      {/* Research & Academic Collaboration             */}
      {/* ============================================= */}

      <section
        id="research-collaboration"
        className="contact-collaboration-section section"
      >

        <div className="container">

          <div className="contact-collaboration-feature">

            <div className="contact-collaboration-icon">

              <FlaskConical
                size={46}
                aria-hidden="true"
              />

            </div>

            <div className="contact-collaboration-content">

              <span className="eyebrow">
                Interdisciplinary Research
              </span>

              <h2>
                Advancing Research Through Collaboration
              </h2>

              <p>
                My academic foundation in computer science,
                mathematics, and political science has
                encouraged me to approach complex problems
                through multiple disciplinary perspectives.
              </p>

              <p>
                I am particularly interested in research
                opportunities involving cybersecurity,
                national security, healthcare systems,
                bioinformatics security, and emerging
                computational technologies.
              </p>

              <div className="contact-collaboration-interests">

                {[
                  "Cybersecurity & National Security",
                  "Healthcare Cybersecurity",
                  "Bioinformatics Security",
                  "Quantum Computing & Cryptography",
                  "Critical Infrastructure Protection",
                  "Interdisciplinary Computing",
                ].map((interest) => (

                  <div
                    key={interest}
                    className="contact-collaboration-interest"
                  >

                    <CheckCircle
                      size={18}
                      aria-hidden="true"
                    />

                    <span>{interest}</span>

                  </div>

                ))}

              </div>

              <div className="contact-collaboration-actions">

                <Link
                  to="/research"
                  className="btn btn-primary"
                >

                  <FlaskConical
                    size={18}
                    aria-hidden="true"
                  />

                  Explore My Research

                </Link>

                <Link
                  to="/education"
                  className="btn btn-secondary"
                >

                  <GraduationCap
                    size={18}
                    aria-hidden="true"
                  />

                  Academic Background

                </Link>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* ============================================= */}
      {/* Professional Connection CTA                   */}
      {/* ============================================= */}

      <section className="contact-connection-section">

        <div className="container">

          <div className="contact-connection-content">

            <div className="contact-connection-icon">

              <Globe
                size={38}
                aria-hidden="true"
              />

            </div>

            <div>

              <span className="eyebrow">
                Professional Connections
              </span>

              <h2>
                Let's Build Something Meaningful
              </h2>

              <p>
                Whether you are exploring potential
                employment, research collaboration,
                academic partnerships, or professional
                networking, I welcome the opportunity
                to start a conversation.
              </p>

            </div>

            <a
              href="#contact-form"
              className="btn btn-primary"
            >

              <MessageSquare
                size={18}
                aria-hidden="true"
              />

              Get in Touch

              <ArrowRight
                size={18}
                aria-hidden="true"
              />

            </a>

          </div>

        </div>

      </section>

    </>
  );
}