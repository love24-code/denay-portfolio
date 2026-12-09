
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";

// Temporary page component
function PlaceholderPage({ title, description }) {
  return (
    <section className="section">
      <div className="container">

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

      </div>
    </section>
  );
}

// Page not found
function NotFoundPage() {
  return (
    <section className="section">
      <div className="container">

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

      </div>
    </section>
  );
}

// Main application
export default function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <main id="main-content">

        <Routes>

          {/* Homepage */}
          <Route
            path="/"
            element={<Home />}
          />

          {/* About */}
          <Route
            path="/about"
            element={
              <PlaceholderPage
                title="About Me"
                description="Get to know my background, interests, values, and personal journey."
              />
            }
          />

          {/* Projects */}
          <Route
            path="/projects"
            element={
              <PlaceholderPage
                title="Technical Projects"
                description="Explore my work in software engineering, cybersecurity, artificial intelligence, and data analytics."
              />
            }
          />

          {/* Experience */}
          <Route
            path="/experience"
            element={
              <PlaceholderPage
                title="Professional Experience"
                description="Discover my professional roles, technical responsibilities, and career development."
              />
            }
          />

          {/* Research */}
          <Route
            path="/research"
            element={
              <PlaceholderPage
                title="Research & Innovation"
                description="Exploring interdisciplinary research, emerging technologies, and real-world challenges."
              />
            }
          />

          {/* Certifications */}
          <Route
            path="/certifications"
            element={
              <PlaceholderPage
                title="Certifications"
                description="Professional credentials, technical training, and continuous learning."
              />
            }
          />

          {/* Leadership */}
          <Route
            path="/leadership"
            element={
              <PlaceholderPage
                title="Leadership & Involvement"
                description="My commitment to leadership, mentorship, service, and community engagement."
              />
            }
          />

          {/* Education */}
          <Route
            path="/education"
            element={
              <PlaceholderPage
                title="Education"
                description="My academic background, interdisciplinary studies, and international learning experiences."
              />
            }
          />

          {/* Contact */}
          <Route
            path="/contact"
            element={
              <PlaceholderPage
                title="Contact"
                description="Connect with me regarding professional opportunities, research, and collaboration."
              />
            }
          />

          {/* 404 */}
          <Route
            path="*"
            element={<NotFoundPage />}
          />

        </Routes>

      </main>

    </BrowserRouter>
  );
}
