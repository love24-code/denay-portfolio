import {
  Mail,
  BriefcaseBusiness,
  GitBranch,
  ExternalLink,
  ArrowRight,
  CheckCircle,
  Clock,
  Globe,
  Info,
} from "lucide-react";


// ======================================================
// Contact Method Icons
// ======================================================

const contactIcons = {
  mail: Mail,
  linkedin: BriefcaseBusiness,
  github: GitBranch,
  globe: Globe,
};


// ======================================================
// Contact Method Branding
// ======================================================

const contactBrands = {
  email: "contact-brand-email",
  linkedin: "contact-brand-linkedin",
  github: "contact-brand-github",
};


// ======================================================
// Contact Card Component
// ======================================================

export default function ContactCard({ method }) {
  const Icon = contactIcons[method.icon] || Mail;

  const brandClass =
    contactBrands[method.id] || "contact-brand-default";

  const isAvailable = Boolean(
    method.available && method.href
  );

  return (
    <article
      className={[
        "card",
        "contact-card",
        brandClass,
        method.featured ? "featured-contact" : "",
        !isAvailable ? "contact-card-unavailable" : "",
      ]
        .filter(Boolean)
        .join(" ")}
      aria-labelledby={`contact-title-${method.id}`}
    >

      {/* Contact Card Header */}

      <div className="contact-card-header">

        <div className="contact-card-icon">
          <Icon size={28} aria-hidden="true" />
        </div>

        <div className="contact-header-content">

          <span className="contact-card-subtitle">
            {method.subtitle}
          </span>

          <h3
            id={`contact-title-${method.id}`}
            className="contact-card-title"
          >
            {method.title}
          </h3>

        </div>

      </div>


      {/* Contact Availability */}

      <div className="contact-card-meta">

        <span
          className={[
            "contact-status",
            isAvailable
              ? "contact-status-available"
              : "contact-status-unavailable",
          ].join(" ")}
        >

          {isAvailable ? (
            <CheckCircle
              size={15}
              aria-hidden="true"
            />
          ) : (
            <Clock
              size={15}
              aria-hidden="true"
            />
          )}

          {isAvailable
            ? "Available"
            : "Currently Unavailable"}

        </span>

      </div>


      {/* Contact Description */}

      <p className="contact-card-description">
        {method.description}
      </p>


      {/* Contact Information */}

      {method.value && isAvailable && (
        <div className="contact-card-value">

          <Icon
            size={17}
            aria-hidden="true"
          />

          <span>{method.value}</span>

        </div>
      )}


      {/* Unavailable Contact Information */}

      {!isAvailable && (
        <div className="contact-unavailable-note">

          <Info
            size={17}
            aria-hidden="true"
          />

          <p>
            Please use one of the other available
            professional contact methods.
          </p>

        </div>
      )}


      {/* Contact Card Footer */}

      <div className="contact-card-footer">

        {isAvailable ? (

          <a
            href={method.href}
            className="contact-card-action"
            target={
              method.external
                ? "_blank"
                : undefined
            }
            rel={
              method.external
                ? "noopener noreferrer"
                : undefined
            }
            aria-label={
              method.external
                ? `${method.action} (opens in a new tab)`
                : method.action
            }
          >

            <span>{method.action}</span>

            {method.external ? (
              <ExternalLink
                size={17}
                aria-hidden="true"
              />
            ) : (
              <ArrowRight
                size={17}
                aria-hidden="true"
              />
            )}

          </a>

        ) : (

          <span className="contact-card-action-disabled">

            <Clock
              size={17}
              aria-hidden="true"
            />

            <span>
              Currently Unavailable
            </span>

          </span>

        )}

      </div>

    </article>
  );
}