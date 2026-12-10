import {
  Award,
  ShieldCheck,
  Brain,
  Code2,
  Target,
  Building2,
  BadgeCheck,
  ExternalLink,
  Info,
  BookOpen,
  Layers,
} from "lucide-react";

import {
  certifications,
  certificationCompetencies,
  certificationTechnologies,
} from "../data/certifications";


// ========================================
// CATEGORY ICONS
// ========================================

const categoryIcons = {
  Cybersecurity: ShieldCheck,
  "Artificial Intelligence": Brain,
  "Software Engineering": Code2,
};


// ========================================
// ISSUER INFORMATION
// ========================================

const issuerInformation = {
  Google: {
    description:
      "Professional technical education supporting cybersecurity knowledge and practical security skills.",

    website:
      "https://grow.google/certificates/",

    websiteLabel:
      "Explore Google Career Certificates",

    mark: "G",

    className: "issuer-google",
  },

  IBM: {
    description:
      "Professional certificate programs and specialized technical learning across cybersecurity, artificial intelligence, and software development.",

    website:
      "https://skillsbuild.org/",

    websiteLabel:
      "Explore IBM SkillsBuild",

    mark: "IBM",

    className: "issuer-ibm",
  },
};


// ========================================
// REUSABLE STATISTICS CARD
// ========================================

function CompetencyStat({ label, value, icon: Icon }) {
  return (
    <div className="competency-stat-card">

      <Icon
        size={28}
        strokeWidth={1.7}
        aria-hidden="true"
      />

      <span className="competency-stat-value">
        {value}
      </span>

      <span className="competency-stat-label">
        {label}
      </span>

    </div>
  );
}


// ========================================
// MAIN COMPONENT
// ========================================

export default function CertificationCompetencies() {

  const totalCredentials = certifications.length;

  const completedCredentials =
    certifications.filter(
      (credential) =>
        credential.status === "Completed"
    ).length;

  const credentialsWithVerification =
    certifications.filter(
      (credential) => Boolean(credential.credentialUrl)
    );

  const credentialsWithoutVerification =
    totalCredentials -
    credentialsWithVerification.length;


  // ========================================
  // ISSUER DISTRIBUTION
  // ========================================

  const issuers = [
    ...new Set(
      certifications.map(
        (credential) => credential.issuer
      )
    ),
  ];

  const issuerDistribution = issuers.map((issuer) => {

    const issuerCredentials =
      certifications.filter(
        (credential) =>
          credential.issuer === issuer
      );

    return {
      name: issuer,

      total: issuerCredentials.length,

      professionalCertificates:
        issuerCredentials.filter(
          (credential) =>
            credential.type ===
            "Professional Certificate"
        ).length,

      trainingCredentials:
        issuerCredentials.filter(
          (credential) =>
            credential.type ===
            "Training Credential"
        ).length,

      information: issuerInformation[issuer],
    };
  });


  // ========================================
  // TECHNICAL CATEGORY DISTRIBUTION
  // ========================================

  const categories = [
    ...new Set(
      certifications.map(
        (credential) => credential.category
      )
    ),
  ];

  const categoryDistribution =
    categories.map((category) => {

      const categoryCredentials =
        certifications.filter(
          (credential) =>
            credential.category === category
        );

      const competencies = [
        ...new Set(
          categoryCredentials.flatMap(
            (credential) =>
              credential.competencies || []
          )
        ),
      ].sort();

      return {
        name: category,

        count: categoryCredentials.length,

        percentage:
          totalCredentials > 0
            ? (
                categoryCredentials.length /
                totalCredentials
              ) * 100
            : 0,

        competencies,

        icon: categoryIcons[category] || Award,
      };
    });


  return (
    <section
      id="certification-competencies"
      className="certification-competencies-section section"
    >

      <div className="container">

        {/* ========================================
            SECTION INTRODUCTION
        ======================================== */}

        <p className="eyebrow">
          Technical Knowledge &amp; Professional Training
        </p>

        <h2 className="section-title">
          Technical Competencies &amp; Credentials
        </h2>

        <div className="accent-line" />

        <p className="section-description">
          My professional training encompasses a
          collection of technical competencies,
          specialized tools, and interdisciplinary
          knowledge that complements my academic
          coursework and practical technical experience.
        </p>


        {/* ========================================
            COMPETENCY STATISTICS
        ======================================== */}

        <div className="competency-statistics-grid">

          <CompetencyStat
            label="Technical Competencies"
            value={certificationCompetencies.length}
            icon={Target}
          />

          <CompetencyStat
            label="Tools & Technical Domains"
            value={certificationTechnologies.length}
            icon={Code2}
          />

          <CompetencyStat
            label="Technical Disciplines"
            value={categories.length}
            icon={Layers}
          />

          <CompetencyStat
            label="Completed Credentials"
            value={completedCredentials}
            icon={Award}
          />

        </div>


        {/* ========================================
            COMPETENCIES BY DISCIPLINE
        ======================================== */}

        <div className="competency-category-heading">

          <h3>Competencies by Technical Discipline</h3>

          <p>
            Explore the knowledge areas represented
            across my professional training.
          </p>

        </div>

        <div className="competency-category-grid">

          {categoryDistribution.map((category) => {

            const Icon = category.icon;

            return (
              <article
                key={category.name}
                className="card competency-category-card"
              >

                <div className="competency-category-icon">

                  <Icon
                    size={30}
                    strokeWidth={1.7}
                    aria-hidden="true"
                  />

                </div>

                <h3>{category.name}</h3>

                <p className="competency-category-count">

                  {category.count}{" "}
                  {category.count === 1
                    ? "Credential"
                    : "Credentials"}

                  {" · "}

                  {category.competencies.length}{" "}
                  Competencies

                </p>

                <div className="competency-tags">

                  {category.competencies.map(
                    (competency) => (

                      <span
                        key={competency}
                        className="competency-skill-tag"
                      >
                        {competency}
                      </span>

                    )
                  )}

                </div>

              </article>
            );
          })}

        </div>


        {/* ========================================
            CONSOLIDATED TOOLS & TECHNOLOGIES
        ======================================== */}

        <article className="card competency-technology-card">

          <div className="competency-section-heading">

            <Code2
              size={30}
              aria-hidden="true"
            />

            <div>

              <h3>Tools &amp; Technical Domains</h3>

              <p>
                Technologies and technical subject areas
                represented throughout my professional
                training.
              </p>

            </div>

          </div>

          <div className="competency-tags">

            {certificationTechnologies.map(
              (technology) => (

                <span
                  key={technology}
                  className="competency-technology-tag"
                >
                  {technology}
                </span>

              )
            )}

          </div>

          <p className="competency-note">

            <Info size={17} aria-hidden="true" />

            These competencies represent areas of
            professional training and learning rather
            than standardized proficiency ratings.

          </p>

        </article>


        {/* ========================================
            CREDENTIAL DISTRIBUTION
        ======================================== */}

        <article className="card credential-distribution-card">

          <div className="competency-section-heading">

            <Layers
              size={30}
              aria-hidden="true"
            />

            <div>

              <h3>Credential Distribution</h3>

              <p>
                Professional credentials organized
                by primary technical discipline.
              </p>

            </div>

          </div>

          <div className="credential-distribution-list">

            {categoryDistribution.map((category) => {

              const Icon = category.icon;

              return (
                <div
                  key={category.name}
                  className="credential-distribution-item"
                >

                  <div className="credential-distribution-label">

                    <span>

                      <Icon
                        size={19}
                        aria-hidden="true"
                      />

                      {category.name}

                    </span>

                    <strong>

                      {category.count}{" "}
                      ({category.percentage.toFixed(1)}%)

                    </strong>

                  </div>

                  <div
                    className="credential-distribution-track"
                    role="meter"
                    aria-label={
                      `${category.name} credential distribution`
                    }
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={
                      Number(category.percentage.toFixed(1))
                    }
                  >

                    <div
                      className="credential-distribution-fill"
                      style={{
                        width: `${category.percentage}%`,
                      }}
                    />

                  </div>

                </div>
              );
            })}

          </div>

        </article>


        {/* ========================================
            ISSUING ORGANIZATIONS
        ======================================== */}

        <div className="credential-issuer-heading">

          <p className="eyebrow">
            Professional Learning Providers
          </p>

          <h3>Issuing Organizations</h3>

          <p>
            Professional credentials earned through
            established technology education providers.
          </p>

        </div>

        <div className="credential-issuer-grid">

          {issuerDistribution.map((issuer) => (

            <article
              key={issuer.name}
              className="card credential-issuer-card"
            >

              <div className="credential-issuer-header">

                <div
                  className={[
                    "credential-issuer-logo",
                    issuer.information?.className ||
                      "issuer-default",
                  ].join(" ")}
                  aria-hidden="true"
                >

                  {issuer.information?.mark ||
                    issuer.name.slice(0, 1)}

                </div>

                <div>

                  <h3>{issuer.name}</h3>

                  <span className="credential-issuer-total">

                    {issuer.total}{" "}
                    {issuer.total === 1
                      ? "Credential"
                      : "Credentials"}

                  </span>

                </div>

              </div>

              {issuer.information?.description && (

                <p className="credential-issuer-description">

                  {issuer.information.description}

                </p>

              )}

              <div className="credential-issuer-statistics">

                <div>

                  <Award
                    size={20}
                    aria-hidden="true"
                  />

                  <strong>
                    {issuer.professionalCertificates}
                  </strong>

                  <span>Professional Certificates</span>

                </div>

                <div>

                  <BookOpen
                    size={20}
                    aria-hidden="true"
                  />

                  <strong>
                    {issuer.trainingCredentials}
                  </strong>

                  <span>Training Credentials</span>

                </div>

              </div>

              {issuer.information?.website && (

                <a
                  href={issuer.information.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="certification-text-link"
                >

                  {issuer.information.websiteLabel}

                  <ExternalLink
                    size={16}
                    aria-hidden="true"
                  />

                </a>

              )}

            </article>

          ))}

        </div>


        {/* ========================================
            CREDENTIAL VERIFICATION
        ======================================== */}

        <article className="card credential-verification-panel">

          <div className="competency-section-heading">

            <BadgeCheck
              size={32}
              aria-hidden="true"
            />

            <div>

              <h3>Credential Verification</h3>

              <p>
                Credential-specific verification links
                are provided when available.
              </p>

            </div>

          </div>

          <div className="credential-verification-stats">

            <div>

              <Award
                size={25}
                aria-hidden="true"
              />

              <strong>{totalCredentials}</strong>

              <span>Total Credentials</span>

            </div>

            <div>

              <BadgeCheck
                size={25}
                aria-hidden="true"
              />

              <strong>
                {credentialsWithVerification.length}
              </strong>

              <span>Verification Links Available</span>

            </div>

            <div>

              <Building2
                size={25}
                aria-hidden="true"
              />

              <strong>
                {credentialsWithoutVerification}
              </strong>

              <span>Without Public Verification Links</span>

            </div>

          </div>


          {credentialsWithVerification.length > 0 ? (

            <div className="credential-verification-list">

              {credentialsWithVerification.map(
                (credential) => (

                  <a
                    key={credential.id}
                    href={credential.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="credential-verification-item"
                  >

                    <BadgeCheck
                      size={22}
                      aria-hidden="true"
                    />

                    <div>

                      <strong>
                        {credential.title}
                      </strong>

                      <span>
                        {credential.issuer}
                      </span>

                    </div>

                    <ExternalLink
                      size={17}
                      aria-hidden="true"
                    />

                  </a>

                )
              )}

            </div>

          ) : (

            <div className="credential-verification-notice">

              <Info
                size={22}
                aria-hidden="true"
              />

              <div>

                <h4>
                  Public Verification Links
                </h4>

                <p>
                  Individual credential verification
                  links are not currently published
                  on this portfolio. Issuing organization
                  information is available on each
                  credential card.
                </p>

              </div>

            </div>

          )}

          <p className="competency-note">

            <Info size={17} aria-hidden="true" />

            Links to issuing organizations provide
            information about their learning programs
            and do not independently verify individual
            credential completion.

          </p>

        </article>

      </div>

    </section>
  );
}