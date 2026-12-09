import "../styles/about.css";

import { Link } from "react-router-dom";
import {
  ArrowRight,
  GraduationCap,
  Globe,
  Code2,
  ShieldCheck,
  Brain,
  FlaskConical,
  Users,
  Target,
  BookOpen,
  Heart,
} from "lucide-react";

import "../styles/about.css";

const academicDisciplines = [
  {
    icon: Code2,
    title: "Computer Science",
    description:
      "Software engineering, cybersecurity, artificial intelligence, database systems, and emerging technologies.",
  },
  {
    icon: BookOpen,
    title: "Mathematics",
    description:
      "Mathematical reasoning, statistical analysis, computational modeling, and quantitative problem-solving.",
  },
  {
    icon: Globe,
    title: "Political Science",
    description:
      "Government systems, public policy, international relations, and the societal implications of technology.",
  },
];

const professionalInterests = [
  "Software Engineering",
  "Cybersecurity",
  "Artificial Intelligence",
  "Machine Learning",
  "Data Science & Analytics",
  "National Security",
  "Healthcare Cybersecurity",
  "Bioinformatics Security",
  "Quantum Computing",
  "Sports & Motorsports Analytics",
  "Interdisciplinary Research",
  "Emerging Technologies",
];

const coreValues = [
  {
    icon: BookOpen,
    title: "Continuous Learning",
    description:
      "Embracing new challenges, exploring unfamiliar disciplines, and continuously expanding my technical knowledge.",
  },
  {
    icon: FlaskConical,
    title: "Curiosity & Innovation",
    description:
      "Asking meaningful questions and exploring creative approaches to complex technical and societal problems.",
  },
  {
    icon: Heart,
    title: "Service & Impact",
    description:
      "Using my education, technical abilities, and leadership experience to contribute to communities and create meaningful change.",
  },
  {
    icon: Users,
    title: "Leadership & Collaboration",
    description:
      "Supporting others, building inclusive environments, and recognizing the importance of diverse perspectives.",
  },
];

export default function About() {
  return (
    <div className="about-page">

      {/* Page Introduction */}

      <section className="about-hero">
        <div className="container">

          <p className="eyebrow">Get to Know Me</p>

          <h1>About Me</h1>

          <div className="accent-line" />

          <h2>
            More Than a Computer Scientist
          </h2>

          <p className="about-hero-description">
            An interdisciplinary thinker, researcher,
            student leader, and lifelong learner driven
            by curiosity, innovation, and the desire
            to make a meaningful impact.
          </p>

        </div>
      </section>

      {/* Personal Journey */}

      <section className="section about-story">
        <div className="container">

          <p className="eyebrow">My Story</p>

          <h2 className="section-title">
            A Journey Shaped by Curiosity
          </h2>

          <div className="accent-line" />

          <div className="about-story-content">

            <p>
              My name is Denay Stokely, and my academic
              background combines computer science,
              mathematics, and political science.
              I am passionate about understanding how
              technology can address complex challenges
              across industries, communities, and society.
            </p>

            <p>
              Growing up in a military family and
              experiencing different environments helped
              shape my adaptability, independence, and
              appreciation for diverse perspectives.
              These experiences encouraged me to approach
              challenges with an open mind and a willingness
              to learn.
            </p>

            <p>
              My academic journey has been driven by a
              desire to explore beyond traditional
              disciplinary boundaries. Through technical
              coursework, independent projects, research,
              professional development, and leadership,
              I have developed an appreciation for the
              connections between technology and the world
              around us.
            </p>

            <p>
              I believe that technology is most valuable
              when it is developed responsibly, securely,
              and with a clear understanding of the people
              and systems it affects.
            </p>

          </div>

        </div>
      </section>

      {/* Academic Background */}

      <section className="section about-academics">
        <div className="container">

          <p className="eyebrow">
            Interdisciplinary Education
          </p>

          <h2 className="section-title">
            Three Disciplines, One Perspective
          </h2>

          <p className="section-description">
            My academic background allows me to approach
            problems through computational, mathematical,
            and societal perspectives.
          </p>

          <div className="academic-grid">

            {academicDisciplines.map((discipline) => {
              const Icon = discipline.icon;

              return (
                <article
                  className="card academic-card"
                  key={discipline.title}
                >
                  <div className="about-icon">
                    <Icon size={30} aria-hidden="true" />
                  </div>

                  <h3>{discipline.title}</h3>

                  <p>{discipline.description}</p>
                </article>
              );
            })}

          </div>

          <Link to="/education" className="about-text-link">
            Explore My Education
            <ArrowRight size={18} />
          </Link>

        </div>
      </section>

      {/* International Experience */}

      <section className="section about-international">
        <div className="container">

          <div className="international-grid">

            <div className="international-content">

              <p className="eyebrow">Global Perspective</p>

              <h2 className="section-title">
                Learning Beyond Borders
              </h2>

              <div className="accent-line" />

              <p>
                My international experiences have shaped
                my understanding of adaptability,
                cultural awareness, and global
                collaboration.
              </p>

              <p>
                In Spring 2027, I plan to study abroad
                at the University of Leeds in the
                United Kingdom, expanding my academic
                experience through advanced computing
                coursework and international learning.
              </p>

            </div>

            <article className="card international-card">

              <div className="about-icon">
                <Globe size={32} aria-hidden="true" />
              </div>

              <p className="eyebrow">
                Upcoming Academic Experience
              </p>

              <h3>University of Leeds</h3>

              <p>United Kingdom</p>

              <p>January – May 2027</p>

              <div className="accent-line" />

              <h4>Planned Master's-Level Coursework</h4>

              <ul className="coursework-list">
                <li>Bio-Inspired Computing</li>
                <li>Data Mining and Text Analytics</li>
              </ul>

              <Link
                to="/education"
                className="about-text-link"
              >
                Learn More
                <ArrowRight size={18} />
              </Link>

            </article>

          </div>

        </div>
      </section>

      {/* Professional Interests */}

      <section className="section about-interests">
        <div className="container">

          <p className="eyebrow">
            Exploring Possibilities
          </p>

          <h2 className="section-title">
            Professional &amp; Research Interests
          </h2>

          <p className="section-description">
            I am particularly interested in the
            intersection of technology, security,
            scientific discovery, and real-world
            applications.
          </p>

          <div className="interests-grid">

            {professionalInterests.map((interest) => (
              <span
                className="interest-tag"
                key={interest}
              >
                {interest}
              </span>
            ))}

          </div>

        </div>
      </section>

      {/* Career Goals */}

      <section className="section about-goals">
        <div className="container">

          <p className="eyebrow">Looking Ahead</p>

          <h2 className="section-title">
            Professional Aspirations
          </h2>

          <div className="goals-grid">

            <article className="card goal-card">

              <div className="about-icon">
                <Target size={30} aria-hidden="true" />
              </div>

              <h3>Technical Career</h3>

              <p>
                Contribute to innovative technical
                solutions through software engineering,
                cybersecurity, artificial intelligence,
                and data-driven problem-solving.
              </p>

            </article>

            <article className="card goal-card">

              <div className="about-icon">
                <GraduationCap
                  size={30}
                  aria-hidden="true"
                />
              </div>

              <h3>Graduate Education</h3>

              <p>
                Pursue advanced graduate studies and
                eventually doctoral research, with an
                emphasis on cybersecurity and
                interdisciplinary applications.
              </p>

            </article>

            <article className="card goal-card">

              <div className="about-icon">
                <ShieldCheck
                  size={30}
                  aria-hidden="true"
                />
              </div>

              <h3>Research &amp; National Security</h3>

              <p>
                Explore cybersecurity challenges in
                national security, healthcare,
                bioinformatics, and emerging
                technological systems.
              </p>

            </article>

          </div>

        </div>
      </section>

      {/* Core Values */}

      <section className="section about-values">
        <div className="container">

          <p className="eyebrow">What Drives Me</p>

          <h2 className="section-title">
            My Core Values
          </h2>

          <div className="values-grid">

            {coreValues.map((value) => {
              const Icon = value.icon;

              return (
                <article
                  className="card value-card"
                  key={value.title}
                >

                  <div className="about-icon">
                    <Icon size={28} aria-hidden="true" />
                  </div>

                  <h3>{value.title}</h3>

                  <p>{value.description}</p>

                </article>
              );
            })}

          </div>

        </div>
      </section>

      {/* Call to Action */}

      <section className="about-cta">
        <div className="container">

          <p className="eyebrow">
            Continue Exploring
          </p>

          <h2>
            Turning Knowledge into Meaningful Impact
          </h2>

          <p>
            Explore my technical projects, professional
            experiences, research, and leadership journey.
          </p>

          <div className="about-cta-buttons">

            <Link to="/projects" className="btn btn-primary">
              View My Projects
              <ArrowRight size={18} />
            </Link>

            <Link to="/contact" className="btn btn-secondary">
              Connect With Me
            </Link>

          </div>

        </div>
      </section>

    </div>
  );
}
