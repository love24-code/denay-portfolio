import { Link } from "react-router-dom";

import {
  Mail,
  MessageSquare,
  BriefcaseBusiness,
  GitBranch,
  Code2,
  ShieldCheck,
  FlaskConical,
  GraduationCap,
  Award,
  Download,
  ArrowRight,
  ExternalLink,
  Globe,
  Users,
  MapPin,
  CheckCircle,
  Layers,
  Target,
  Network,
} from "lucide-react";

import ContactCard from "../components/ContactCard";
import ContactOpportunities from "../components/ContactOpportunities";
import ContactForm from "../components/ContactForm";

import {
  contactProfile,
  contactMethods,
  availableContactMethods,
  professionalOpportunities,
  engagementTypes,
  professionalResources,
  professionalFocusAreas,
  contactFormConfig,
} from "../data/contact";

import "../styles/contact.css";


// ======================================================
// Professional Resource Icons
// ======================================================

const resourceIcons = {
  download: Download,
  code: Code2,
  briefcase: BriefcaseBusiness,
  research: FlaskConical,
  education: GraduationCap,
  award: Award,
};


// ======================================================
// Contact Statistics Card
// ======================================================

function ContactStatCard({
  icon: Icon,
  value,
  label,
}) {
  return (
    <div className="contact-stat-card">

      <Icon
        size={30}
        aria-hidden="true"
      />

      <span className="contact-stat-value">
        {value}
      </span>

      <span className="contact-stat-label">
        {label}
      </span>

    </div>
  );
}


// ======================================================
// Professional Resource Card
// ======================================================

function ProfessionalResourceCard({ resource }) {

  const Icon =
    resourceIcons[resource.icon] || Layers;

  return (
    <article
      className="card contact-resource-card"
      aria-labelledby={`resource-${resource.id}`}
    >

      <div className="contact-resource-icon">

        <Icon
          size={28}
          aria-hidden="true"
        />

      </div>

      <h3 id={`resource-${resource.id}`}>
        {resource.title}
      </h3>

      <p>{resource.description}</p>


      {/* Downloadable Resources */}

      {resource.download ? (

        <a
          href={resource.href}
          download="Denay_Stokely_Resume.pdf"
          className="contact-text-link"
        >

          {resource.action}

          <Download
            size={17}
            aria-hidden="true"
          />

        </a>

      ) : resource.external ? (

        <a
          href={resource.href}
          target="_blank"
          rel="noopener noreferrer"
          className="contact-text-link"
        >

          {resource.action}

          <ExternalLink
            size={17}
            aria-hidden="true"
          />

        </a>

      ) : (

        <Link
          to={resource.href}
          className="contact-text-link"
        >

          {resource.action}

          <ArrowRight
            size={17}
            aria-hidden="true"
          />

        </Link>

      )}

    </article>
  );
}


// ======================================================
// Main Contact Page
// ======================================================

export default function Contact() {

  const isFormConfigured = Boolean(
    contactFormConfig.endpoint.trim()
  );

  const availableEngagements = [
    {
      id: "employment",
      label: "Employment Opportunities",
      available:
        contactProfile.availability.employment,
    },
    {
      id: "internships",
      label: "Internship Opportunities",
      available:
        contactProfile.availability.internships,
    },
    {
      id: "research",
      label: "Research Collaboration",
      available:
        contactProfile.availability.research,
    },
    {
      id: "academic",
      label: "Academic Collaboration",
      available:
        contactProfile.availability.academicCollaboration,
    },
    {
      id: "networking",
      label: "Professional Networking",
      available:
        contactProfile.availability.networking,
    },
    {
      id: "projects",
      label: "Project Collaboration",
      available:
        contactProfile.availability.projectCollaboration,
    },
  ].filter((engagement) => engagement.available);


  return (
    <main className="contact-page">


      {/* ============================================= */}
      {/* Contact Hero                                  */}
      {/* ============================================= */}

      <section className="contact-hero section">

        <div className="container">

          <div className="contact-hero-content">

            <span className="eyebrow">
              Professional Connections
            </span>

            <h1>Let's Connect.</h1>

            <div className="accent-line" />

            <h2 className="contact-hero-subtitle">
              Technology. Research. Collaboration.
            </h2>

            <p className="contact-hero-description">
              I am {contactProfile.name}, a computer
              scientist and interdisciplinary researcher
              interested in developing technical solutions,
              advancing research, and contributing to
              meaningful professional initiatives.
            </p>

            <p className="contact-hero-description">
              Whether you are a recruiter, industry
              professional, researcher, academic
              institution, or potential collaborator,
              I welcome opportunities to connect and
              explore how we can work together.
            </p>


            {/* Professional Location */}

            <div className="contact-hero-location">

              <MapPin
                size={19}
                aria-hidden="true"
              />

              <span>{contactProfile.location}</span>

            </div>


            {/* Hero Actions */}

            <div className="contact-hero-actions">

              <a
                href={
                  isFormConfigured
                    ? "#contact-form"
                    : "#contact-methods"
                }
                className="btn btn-primary"
              >

                <MessageSquare
                  size={19}
                  aria-hidden="true"
                />

                Get in Touch

                <ArrowRight
                  size={18}
                  aria-hidden="true"
                />

              </a>

              <a
                href={contactProfile.resume}
                download="Denay_Stokely_Resume.pdf"
                className="btn btn-resume"
              >

                <Download
                  size={19}
                  aria-hidden="true"
                />

                Download Resume

              </a>

              <a
                href={contactProfile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >

                <BriefcaseBusiness
                  size={19}
                  aria-hidden="true"
                />

                Connect on LinkedIn

              </a>

            </div>


            {/* Professional Availability */}

            {availableEngagements.length > 0 && (

              <div className="contact-hero-availability">

                <CheckCircle
                  size={19}
                  aria-hidden="true"
                />

                <span>
                  Open to professional opportunities
                  and research collaboration
                </span>

              </div>

            )}

          </div>

        </div>

      </section>


      {/* ============================================= */}
      {/* Contact Statistics                            */}
      {/* ============================================= */}

      <section
        className="contact-statistics"
        aria-label="Professional connection statistics"
      >

        <div className="container">

          <div className="contact-stats-grid">

            <ContactStatCard
              icon={Mail}
              value={availableContactMethods.length}
              label="Available Contact Methods"
            />

            <ContactStatCard
              icon={Layers}
              value={professionalOpportunities.length}
              label="Professional Fields"
            />

            <ContactStatCard
              icon={Users}
              value={engagementTypes.length}
              label="Engagement Types"
            />

            <ContactStatCard
              icon={Target}
              value={professionalFocusAreas.length}
              label="Areas of Interest"
            />

          </div>

        </div>

      </section>


      {/* ============================================= */}
      {/* Professional Contact Methods                  */}
      {/* ============================================= */}

      <section
        id="contact-methods"
        className="contact-methods-section section"
      >

        <div className="container">

          <span className="eyebrow">
            Professional Correspondence
          </span>

          <h2 className="section-title">
            Professional Contact Methods
          </h2>

          <div className="accent-line" />

          <p className="section-description">
            Connect with me through the professional
            platforms below to discuss employment,
            technical projects, research collaboration,
            academic opportunities, and networking.
          </p>

          <div className="contact-card-grid">

            {contactMethods.map((method) => (

              <ContactCard
                key={method.id}
                method={method}
              />

            ))}

          </div>


          {/* Contact Availability Panel */}

          <div className="card contact-availability-panel">

            <div className="contact-availability-heading">

              <div className="contact-availability-icon">

                <Network
                  size={30}
                  aria-hidden="true"
                />

              </div>

              <div>

                <span className="eyebrow">
                  Professional Availability
                </span>

                <h3>Open to New Connections</h3>

                <p>
                  I welcome inquiries involving the
                  following professional and academic
                  opportunities.
                </p>

              </div>

            </div>

            <div className="contact-availability-grid">

              {availableEngagements.map((engagement) => (

                <div
                  key={engagement.id}
                  className="contact-availability-item"
                >

                  <CheckCircle
                    size={19}
                    aria-hidden="true"
                  />

                  <span>{engagement.label}</span>

                </div>

              ))}

            </div>

          </div>

        </div>

      </section>


      {/* ============================================= */}
      {/* Professional Opportunities                    */}
      {/* ============================================= */}

      <ContactOpportunities />


      {/* ============================================= */}
      {/* Contact Form                                  */}
      {/* ============================================= */}

      <ContactForm />


      {/* ============================================= */}
      {/* Professional Resources                        */}
      {/* ============================================= */}

      <section
        id="professional-resources"
        className="contact-resources-section section"
      >

        <div className="container">

          <span className="eyebrow">
            Explore My Qualifications
          </span>

          <h2 className="section-title">
            Professional Resources
          </h2>

          <div className="accent-line" />

          <p className="section-description">
            Explore my technical experience, academic
            background, research contributions,
            professional certifications, and project
            portfolio to learn more about my
            qualifications and professional interests.
          </p>

          <div className="contact-resource-grid">

            {professionalResources.map((resource) => (

              <ProfessionalResourceCard
                key={resource.id}
                resource={resource}
              />

            ))}

          </div>


          {/* GitHub Portfolio Feature */}

          <div className="contact-github-feature">

            <div className="contact-github-icon">

              <GitBranch
                size={42}
                aria-hidden="true"
              />

            </div>

            <div className="contact-github-content">

              <span className="eyebrow">
                Technical Portfolio
              </span>

              <h3>Explore My Work on GitHub</h3>

              <p>
                My GitHub portfolio provides additional
                insight into my technical projects,
                software development experience,
                cybersecurity interests, and applied
                computational research.
              </p>

              <div className="contact-github-actions">

                <a
                  href={contactProfile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >

                  <GitBranch
                    size={18}
                    aria-hidden="true"
                  />

                  GitHub Profile

                  <ExternalLink
                    size={16}
                    aria-hidden="true"
                  />

                </a>

                <a
                  href={contactProfile.githubProjects}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                >

                  <Code2
                    size={18}
                    aria-hidden="true"
                  />

                  Project Repository

                  <ExternalLink
                    size={16}
                    aria-hidden="true"
                  />

                </a>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* ============================================= */}
      {/* Professional Values                           */}
      {/* ============================================= */}

      <section className="contact-values-section section">

        <div className="container">

          <span className="eyebrow">
            Professional Philosophy
          </span>

          <h2 className="section-title">
            Building Meaningful Professional Relationships
          </h2>

          <div className="accent-line" />

          <p className="section-description">
            I approach professional relationships with
            curiosity, integrity, collaboration, and
            a commitment to continuous learning.
          </p>

          <div className="contact-values-grid">

            {[
              {
                title: "Professional Integrity",
                icon: ShieldCheck,
                description:
                  "Approaching professional responsibilities with accountability, ethical judgment, and respect for others.",
              },
              {
                title: "Interdisciplinary Collaboration",
                icon: Network,
                description:
                  "Recognizing the value of diverse academic, technical, and professional perspectives when addressing complex challenges.",
              },
              {
                title: "Continuous Learning",
                icon: GraduationCap,
                description:
                  "Remaining committed to academic growth, professional development, and emerging technological advancements.",
              },
              {
                title: "Meaningful Contributions",
                icon: Target,
                description:
                  "Applying technical knowledge, research, and leadership to initiatives that create meaningful and lasting impact.",
              },
            ].map((value) => {

              const Icon = value.icon;

              return (

                <article
                  key={value.title}
                  className="card contact-value-card"
                >

                  <div className="contact-value-icon">

                    <Icon
                      size={28}
                      aria-hidden="true"
                    />

                  </div>

                  <h3>{value.title}</h3>

                  <p>{value.description}</p>

                </article>

              );

            })}

          </div>

        </div>

      </section>


      {/* ============================================= */}
      {/* Final Contact CTA                             */}
      {/* ============================================= */}

      <section className="contact-cta section">

        <div className="container">

          <div className="contact-cta-content">

            <div className="contact-cta-icon">

              <Globe
                size={48}
                aria-hidden="true"
              />

            </div>

            <span className="eyebrow">
              Connect. Collaborate. Innovate.
            </span>

            <h2>Let's Create Meaningful Impact.</h2>

            <p>
              I am excited to connect with individuals
              and organizations that value innovation,
              interdisciplinary research, professional
              growth, and the responsible application
              of technology.
            </p>

            <p>
              I look forward to exploring opportunities
              to contribute, collaborate, and continue
              learning.
            </p>

            <div className="contact-cta-actions">

              <a
                href={
                  isFormConfigured
                    ? "#contact-form"
                    : "#contact-methods"
                }
                className="btn btn-primary"
              >

                <Mail
                  size={19}
                  aria-hidden="true"
                />

                Get in Touch

              </a>

              <a
                href={contactProfile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >

                <BriefcaseBusiness
                  size={19}
                  aria-hidden="true"
                />

                Connect on LinkedIn

              </a>

              <Link
                to="/"
                className="btn btn-secondary"
              >

                Return to Home

                <ArrowRight
                  size={18}
                  aria-hidden="true"
                />

              </Link>

            </div>

          </div>

        </div>

      </section>

    </main>
  );
}