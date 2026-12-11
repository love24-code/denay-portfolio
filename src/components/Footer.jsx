import { Link, NavLink } from "react-router-dom";

import {
  House,
  UserRound,
  Code2,
  BriefcaseBusiness,
  FlaskConical,
  Award,
  Users,
  GraduationCap,
  Mail,
  ShieldCheck,
  Brain,
  ChartNoAxesCombined,
  GitBranch,
  Download,
  MapPin,
  ArrowUp,
  ArrowRight,
  ExternalLink,
  Globe,
  Heart,
} from "lucide-react";

import {
  footerProfile,
  footerNavigation,
  footerFocusAreas,
  footerSocialLinks,
  footerResources,
  footerCTA,
  footerLegal,
  footerConfig,
} from "../data/footer";

import "../styles/footer.css";

// ======================================================
// FOOTER ICON MAPPING
// ======================================================

const footerIcons = {
  home: House,
  user: UserRound,
  code: Code2,
  briefcase: BriefcaseBusiness,
  research: FlaskConical,
  award: Award,
  users: Users,
  education: GraduationCap,
  mail: Mail,
  shield: ShieldCheck,
  brain: Brain,
  chart: ChartNoAxesCombined,
  linkedin: BriefcaseBusiness,
  github: GitBranch,
  download: Download,
  globe: Globe,
};

// ======================================================
// REUSABLE FOOTER LINK
// ======================================================

function FooterLink({
  item,
  className = "footer-link",
  showIcon = true,
  showLabel = true,
}) {
  const Icon = footerIcons[item.icon] || ArrowRight;

  const href = item.href || item.path;

  const content = (
    <>
      {showIcon && (
        <Icon size={16} aria-hidden="true" />
      )}

      {showLabel && <span>{item.label}</span>}

      {item.external && showLabel && (
        <ExternalLink
          size={12}
          className="footer-external-icon"
          aria-hidden="true"
        />
      )}
    </>
  );

  if (item.download) {
    return (
      <a
        href={href}
        download={footerConfig.resumeFilename}
        className={className}
        aria-label={item.description || item.label}
        title={item.label}
      >
        {content}
      </a>
    );
  }

  if (item.external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
        aria-label={`${
          item.description || item.label
        } (opens in a new tab)`}
        title={item.label}
      >
        {content}
      </a>
    );
  }

  return (
    <Link
      to={href}
      className={className}
      aria-label={item.description || item.label}
      title={item.label}
    >
      {content}
    </Link>
  );
}

// ======================================================
// FOOTER BRANDING
// ======================================================

function FooterBrand() {
  return (
    <div className="footer-brand-section">

      <Link
        to="/"
        className="footer-brand"
        aria-label={`${footerProfile.name} — Homepage`}
      >
        <div
          className="footer-monogram"
          aria-hidden="true"
        >
          {footerProfile.initials}
        </div>

        <div className="footer-brand-text">

          <span className="footer-brand-name">
            {footerProfile.name}
          </span>

          <span className="footer-brand-title">
            {footerProfile.title}
          </span>

        </div>
      </Link>

      <p className="footer-description">
        {footerProfile.description}
      </p>

      {footerConfig.showLocation && (
        <div className="footer-location">
          <MapPin size={17} aria-hidden="true" />

          <span>{footerProfile.location}</span>
        </div>
      )}

      <div className="footer-availability">

        <span
          className="footer-availability-dot"
          aria-hidden="true"
        />

        <span>{footerProfile.availability}</span>

      </div>

      {footerConfig.showSocialLinks && (
        <div className="footer-social-section">

          <h3 className="footer-social-heading">
            Professional Connections
          </h3>

          <div className="footer-social-links">

            {footerSocialLinks.map((item) => (
              <FooterLink
                key={item.id}
                item={item}
                className={`footer-social-link footer-social-${item.id}`}
                showLabel={false}
              />
            ))}

          </div>

        </div>
      )}

    </div>
  );
}

// ======================================================
// FOOTER QUICK NAVIGATION
// ======================================================

function FooterNavigation() {
  return (
    <nav
      className="footer-navigation-section"
      aria-labelledby="footer-navigation-heading"
    >

      <h2
        id="footer-navigation-heading"
        className="footer-section-heading"
      >
        Quick Navigation
      </h2>

      <div className="footer-heading-accent" />

      <ul className="footer-navigation-list">

        {footerNavigation.map((item) => {
          const Icon =
            footerIcons[item.icon] || ArrowRight;

          return (
            <li key={item.id}>

              <NavLink
                to={item.path}
                end={item.path === "/"}
                className={({ isActive }) =>
                  `footer-navigation-link${
                    isActive ? " active" : ""
                  }`
                }
              >

                <Icon
                  size={15}
                  aria-hidden="true"
                />

                <span>{item.label}</span>

              </NavLink>

            </li>
          );
        })}

      </ul>

    </nav>
  );
}

// ======================================================
// PROFESSIONAL FOCUS AREAS
// ======================================================

function FooterFocus() {
  return (
    <section
      className="footer-focus-section"
      aria-labelledby="footer-focus-heading"
    >

      <h2
        id="footer-focus-heading"
        className="footer-section-heading"
      >
        Professional Focus
      </h2>

      <div className="footer-heading-accent" />

      <ul className="footer-focus-list">

        {footerFocusAreas.map((item) => (
          <li key={item.id}>

            <FooterLink
              item={item}
              className="footer-focus-link"
            />

          </li>
        ))}

      </ul>

    </section>
  );
}

// ======================================================
// PROFESSIONAL RESOURCES
// ======================================================

function FooterResources() {
  return (
    <section
      className="footer-resources-section"
      aria-labelledby="footer-resources-heading"
    >

      <h2
        id="footer-resources-heading"
        className="footer-section-heading"
      >
        Professional Resources
      </h2>

      <div className="footer-heading-accent" />

      <ul className="footer-resources-list">

        {footerResources.map((item) => (
          <li key={item.id}>

            <FooterLink
              item={item}
              className="footer-resource-link"
            />

          </li>
        ))}

      </ul>

    </section>
  );
}

// ======================================================
// FOOTER CALL TO ACTION
// ======================================================

function FooterCallToAction() {
  return (
    <section
      className="footer-cta"
      aria-labelledby="footer-cta-heading"
    >

      <div
        className="footer-cta-icon"
        aria-hidden="true"
      >
        <Globe size={32} />
      </div>

      <div className="footer-cta-content">

        <span className="footer-cta-eyebrow">
          {footerCTA.eyebrow}
        </span>

        <h2 id="footer-cta-heading">
          {footerCTA.title}
        </h2>

        <p>{footerCTA.description}</p>

      </div>

      <div className="footer-cta-actions">

        <FooterLink
          item={footerCTA.primaryAction}
          className="footer-button footer-button-primary"
        />

        <FooterLink
          item={footerCTA.secondaryAction}
          className="footer-button footer-button-secondary"
        />

      </div>

    </section>
  );
}

// ======================================================
// DEVELOPMENT TECHNOLOGIES
// ======================================================

function FooterTechnologies() {
  return (
    <div className="footer-technologies">

      <div className="footer-technologies-heading">

        <Code2 size={16} aria-hidden="true" />

        <span>Built With</span>

      </div>

      <ul className="footer-technology-list">

        {footerLegal.technologies.map((technology) => (
          <li
            key={technology}
            className="footer-technology-tag"
          >
            {technology}
          </li>
        ))}

      </ul>

    </div>
  );
}

// ======================================================
// COPYRIGHT AND BACK TO TOP
// ======================================================

function FooterBottom() {
  function handleBackToTop() {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion
        ? "instant"
        : "smooth",
    });
  }

  return (
    <div className="footer-bottom">

      <div className="footer-copyright-section">

        <p className="footer-copyright">
          {footerLegal.copyright}
        </p>

        {footerConfig.showDeveloperCredit && (
          <p className="footer-developer-credit">

            <Heart size={13} aria-hidden="true" />

            <span>{footerLegal.attribution}</span>

          </p>
        )}

      </div>

      {footerConfig.showBackToTop && (
        <button
          type="button"
          className="footer-back-to-top"
          onClick={handleBackToTop}
          aria-label="Scroll back to the top of the page"
        >

          <span>{footerConfig.backToTopLabel}</span>

          <span className="footer-back-to-top-icon">

            <ArrowUp size={19} aria-hidden="true" />

          </span>

        </button>
      )}

    </div>
  );
}

// ======================================================
// MAIN FOOTER COMPONENT
// ======================================================

export default function Footer() {
  return (
    <footer className="site-footer">

      <div
        className="footer-top-accent"
        aria-hidden="true"
      />

      <div className="container footer-container">

        {/* Main Footer Content */}

        <div className="footer-main">

          <FooterBrand />

          <FooterNavigation />

          {footerConfig.showProfessionalFocus && (
            <FooterFocus />
          )}

          {footerConfig.showProfessionalResources && (
            <FooterResources />
          )}

        </div>

        {/* Professional Call to Action */}

        {footerConfig.showCallToAction && (
          <FooterCallToAction />
        )}

        {/* Development Technologies */}

        {footerConfig.showTechnologies && (
          <FooterTechnologies />
        )}

        {/* Copyright and Back to Top */}

        <FooterBottom />

      </div>

    </footer>
  );
}