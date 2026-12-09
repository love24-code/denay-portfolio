import "../styles/home.css";
import { Link } from "react-router-dom";
import "../styles/home.css";

import {
  ArrowRight,
  GitBranch,
  BriefcaseBusiness,
  Mail,
  Code2,
  ShieldCheck,
  Brain,
  ChartNoAxesCombined,
  FlaskConical,
  Users,
  GraduationCap,
  Award,
  Trophy,
  UserRound,
  Download,
} from "lucide-react";

const expertise = [
  {
    icon: Code2,
    title: "Software Engineering",
    description:
      "Developing responsive, accessible, and scalable applications using modern programming languages and frameworks.",
  },
  {
    icon: ShieldCheck,
    title: "Cybersecurity",
    description:
      "Exploring network security, digital forensics, vulnerability management, secure systems, and national security.",
  },
  {
    icon: Brain,
    title: "Artificial Intelligence",
    description:
      "Building machine learning models and exploring practical applications of artificial intelligence.",
  },
  {
    icon: ChartNoAxesCombined,
    title: "Data & Analytics",
    description:
      "Transforming complex datasets into meaningful insights through statistical analysis, visualization, and predictive modeling.",
  },
  {
    icon: FlaskConical,
    title: "Research & Innovation",
    description:
      "Combining computer science, mathematics, and political science to investigate interdisciplinary challenges.",
  },
  {
    icon: Users,
    title: "Leadership & Mentorship",
    description:
      "Supporting student development, community engagement, organizational leadership, and STEM education.",
  },
];

const highlights = [
  {
    icon: Award,
    value: "11",
    label: "Professional Credentials",
  },
  {
    icon: GraduationCap,
    value: "3",
    label: "Academic Disciplines",
  },
  {
    icon: Trophy,
    value: "1st",
    label: "CTF Competition",
  },
];

const featuredProjects = [
  {
    category: "Machine Learning | Motorsports Analytics",
    title: "Formula 1 World Championship Prediction",
    description:
      "A machine learning project predicting eventual Formula 1 World Drivers' Champions using historical race data and season checkpoints.",
    technologies: [
      "Python",
      "Pandas",
      "Scikit-learn",
      "Machine Learning",
    ],
  },
  {
    category: "Software Engineering | AI | Cybersecurity",
    title: "BusinessPulse",
    description:
      "An AI-powered business health dashboard designed to help small businesses understand financial performance, customer sentiment, and growth opportunities.",
    technologies: [
      "React",
      "Vite",
      "JavaScript",
      "Recharts",
    ],
  },
  {
    category: "Sports Analytics | Predictive Modeling",
    title: "NBA Shot Outcome Prediction",
    description:
      "A data analytics and predictive modeling project exploring basketball shot outcomes through statistical and machine learning techniques.",
    technologies: [
      "Python",
      "R",
      "Data Analytics",
      "Statistics",
    ],
  },
];

export default function Home() {
  return (
    <div className="home-page">

      {/* Hero Section */}
      <section className="home-hero">
        <div className="container hero-container">

          <div className="hero-content">
            <p className="eyebrow">
              Welcome to my portfolio
            </p>

            <h1>Denay Stokely</h1>

            <div className="accent-line" />

            <h2 className="hero-subtitle">
              Computer Scientist &amp;
              Interdisciplinary Researcher
            </h2>

            <p className="hero-description">
              Bridging technology, research, innovation,
              and leadership to solve meaningful
              real-world challenges.
            </p>

            <p className="hero-background">
              Computer Science at California State
              University San Marcos, with minors in
              Mathematics and Political Science.
            </p>

            <div className="hero-buttons">
  <Link to="/projects" className="btn btn-primary">
    Explore My Work
    <ArrowRight size={18} />
  </Link>

  <a
    href="/documents/Denay_Stokely_Resume.pdf"
    download="Denay_Stokely_Resume.pdf"
    className="btn btn-resume"
  >
    <Download size={18} aria-hidden="true" />
    Download Resume
  </a>

  <Link to="/contact" className="btn btn-secondary">
    Contact Me
  </Link>
</div>

            <div className="hero-socials">
  <a
    href="https://github.com/love24-code"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="GitHub profile"
    title="GitHub"
  >
    <GitBranch size={23} />
  </a>

  <a
    href="https://www.linkedin.com/in/denay-stokely"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="LinkedIn profile"
    title="LinkedIn"
  >
    <BriefcaseBusiness size={23} />
  </a>

  <Link
    to="/contact"
    aria-label="Contact information"
    title="Contact Me"
  >
    <Mail size={23} />
  </Link>
</div>
          </div>

          {/* Professional Photograph */}
          <div className="hero-image-container">
            <div className="hero-image-placeholder">
              <UserRound size={100} strokeWidth={1} />
              <span>Professional Photograph</span>
            </div>
          </div>

        </div>
      </section>

      {/* Professional Highlights */}
      <section
        className="home-highlights"
        aria-label="Professional highlights"
      >
        <div className="container highlights-grid">

          {highlights.map((highlight) => {
            const Icon = highlight.icon;

            return (
              <div
                className="highlight-item"
                key={highlight.label}
              >
                <Icon size={30} aria-hidden="true" />

                <span className="highlight-value">
                  {highlight.value}
                </span>

                <span className="highlight-label">
                  {highlight.label}
                </span>
              </div>
            );
          })}

        </div>
      </section>

      {/* Professional Introduction */}
      <section className="section home-introduction">
        <div className="container">

          <p className="eyebrow">Who I Am</p>

          <h2 className="section-title">
            Technology with Purpose
          </h2>

          <div className="accent-line" />

          <p>
            I am a computer science student,
            interdisciplinary researcher, and student
            leader passionate about using technology
            to address complex challenges.
          </p>

          <p>
            My interests span software engineering,
            cybersecurity, artificial intelligence,
            data analytics, national security, and
            emerging technologies. My interdisciplinary
            academic background allows me to approach
            technical problems from computational,
            mathematical, and societal perspectives.
          </p>

          <Link to="/about" className="home-text-link">
            Learn more about me
            <ArrowRight size={18} />
          </Link>

        </div>
      </section>

      {/* Areas of Expertise */}
      <section className="section home-expertise">
        <div className="container">

          <p className="eyebrow">What I Do</p>

          <h2 className="section-title">
            Areas of Expertise
          </h2>

          <p className="section-description">
            My technical and professional interests
            reflect a commitment to interdisciplinary
            learning, innovation, and continuous growth.
          </p>

          <div className="expertise-grid">

            {expertise.map((area) => {
              const Icon = area.icon;

              return (
                <article
                  className="card expertise-card"
                  key={area.title}
                >
                  <div className="expertise-icon">
                    <Icon size={28} aria-hidden="true" />
                  </div>

                  <h3>{area.title}</h3>

                  <p>{area.description}</p>
                </article>
              );
            })}

          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="section home-projects">
        <div className="container">

          <p className="eyebrow">Selected Work</p>

          <h2 className="section-title">
            Featured Projects
          </h2>

          <p className="section-description">
            Explore selected projects demonstrating
            my technical skills, research interests,
            and problem-solving abilities.
          </p>

          <div className="featured-projects-grid">

            {featuredProjects.map((project) => (
              <article
                className="card featured-project-card"
                key={project.title}
              >
                <p className="project-category">
                  {project.category}
                </p>

                <h3>{project.title}</h3>

                <p>{project.description}</p>

                <div className="technology-tags">
                  {project.technologies.map((technology) => (
                    <span
                      className="technology-tag"
                      key={technology}
                    >
                      {technology}
                    </span>
                  ))}
                </div>

                <Link
                  to="/projects"
                  className="home-text-link"
                >
                  Explore projects
                  <ArrowRight size={17} />
                </Link>
              </article>
            ))}

          </div>

          <div className="view-all-projects">
            <Link
              to="/projects"
              className="btn btn-primary"
            >
              View All Projects
              <ArrowRight size={18} />
            </Link>
          </div>

        </div>
      </section>

      {/* Contact Call to Action */}
      <section className="home-contact">
        <div className="container">

          <p className="eyebrow">
            Let's Connect
          </p>

          <h2>
            Building the Future Through Technology
          </h2>

          <p>
            I am interested in opportunities involving
            software engineering, cybersecurity,
            artificial intelligence, research,
            data analytics, and emerging technologies.
          </p>

          <Link
            to="/contact"
            className="btn btn-primary"
          >
            Get in Touch
            <ArrowRight size={18} />
          </Link>

        </div>
      </section>

    </div>
  );
}
