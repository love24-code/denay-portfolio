
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
} from "react-router-dom";

import Navbar from "./components/Navbar";

/* Temporary Homepage */

function HomePage() {
  return (
    <section className="container section">
      <p className="eyebrow">
        Welcome to my portfolio
      </p>

      <h1 style={{ marginTop: "16px" }}>
        Denay Stokely
      </h1>

      <div className="accent-line" />

      <h2>
        Computer Science & Interdisciplinary Research
      </h2>

      <p
        style={{
          marginTop: "24px",
          maxWidth: "750px",
          fontSize: "1.1rem",
        }}
      >
        Exploring the intersection of software engineering,
        cybersecurity, artificial intelligence, data analytics,
        and emerging technologies through curiosity,
        creativity, and innovation.
      </p>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "16px",
          marginTop: "32px",
        }}
      >
        <Link to="/projects" className="btn btn-primary">
          Explore My Work
        </Link>

        <a
          href="https://github.com/love24-code"
          className="btn btn-secondary"
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub
        </a>
      </div>
    </section>
  );
}

/* Temporary Page Template */

function PlaceholderPage({ title, description }) {
  return (
    <section className="container section">
      <p className="eyebrow">
        Denay Stokely | Portfolio
      </p>

      <h1 style={{ marginTop: "16px" }}>
        {title}
      </h1>

      <div className="accent-line" />

      <p className="section-description">
        {description}
      </p>

      <div className="card">
        <h3>Coming Soon</h3>

        <p style={{ marginTop: "12px" }}>
          This section is currently under development.
        </p>
      </div>
    </section>
  );
}

/* Page Not Found */

function NotFoundPage() {
  return (
    <section className="container section">
      <p className="eyebrow">Error 404</p>

      <h1>Page Not Found</h1>

      <div className="accent-line" />

      <p>
        The page you are looking for does not exist.
      </p>

      <Link
        to="/"
        className="btn btn-primary"
        style={{ marginTop: "24px" }}
      >
        Return Home
      </Link>
    </section>
  );
}

/* Main Application */

export default function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <main id="main-content">
        <Routes>

          <Route
            path="/"
            element={<HomePage />}
          />

          <Route
            path="/about"
            element={
              <PlaceholderPage
                title="About Me"
                description="Get to know my background, interests, values, and personal journey."
              />
            }
          />

          <Route
            path="/projects"
            element={
              <PlaceholderPage
                title="Technical Projects"
                description="Explore my work in software engineering, cybersecurity, artificial intelligence, and data analytics."
              />
            }
          />

          <Route
            path="/experience"
            element={
              <PlaceholderPage
                title="Professional Experience"
                description="Discover my professional roles, technical responsibilities, and career development."
              />
            }
          />

          <Route
            path="/research"
            element={
              <PlaceholderPage
                title="Research & Innovation"
                description="Exploring interdisciplinary research, emerging technologies, and real-world challenges."
              />
            }
          />

          <Route
            path="/certifications"
            element={
              <PlaceholderPage
                title="Certifications"
                description="Professional credentials, technical training, and continuous learning."
              />
            }
          />

          <Route
            path="/leadership"
            element={
              <PlaceholderPage
                title="Leadership & Involvement"
                description="My commitment to leadership, mentorship, service, and community engagement."
              />
            }
          />

          <Route
            path="/education"
            element={
              <PlaceholderPage
                title="Education"
                description="My academic background, interdisciplinary studies, and international learning experiences."
              />
            }
          />

          <Route
            path="/contact"
            element={
              <PlaceholderPage
                title="Contact"
                description="Connect with me regarding professional opportunities, research, and collaboration."
              />
            }
          />

          <Route
            path="*"
            element={<NotFoundPage />}
          />

        </Routes>
      </main>

    </BrowserRouter>
  );
}
