import {
  BrowserRouter,
  Routes,
  Route,
  Link,
} from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import SEO from "./components/SEO";
import StructuredData from "./components/StructuredData";

import Home from "./pages/Home";
import About from "./pages/About";
import Projects from "./pages/Projects";
import Experience from "./pages/Experience";
import Research from "./pages/Research";
import Certifications from "./pages/Certifications";
import Leadership from "./pages/Leadership";
import Education from "./pages/Education";
import Contact from "./pages/Contact";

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

      <ScrollToTop />
<SEO />
      <StructuredData />
      <div className="portfolio-app">

        <Navbar />

        <div className="portfolio-content">

          <Routes>

            <Route
              path="/"
              element={<Home />}
            />

            <Route
              path="/about"
              element={<About />}
            />

            <Route
              path="/projects"
              element={<Projects />}
            />

            <Route
              path="/experience"
              element={<Experience />}
            />

            <Route
              path="/research"
              element={<Research />}
            />

            <Route
              path="/certifications"
              element={<Certifications />}
            />

            <Route
              path="/leadership"
              element={<Leadership />}
            />

            <Route
              path="/education"
              element={<Education />}
            />

            <Route
              path="/contact"
              element={<Contact />}
            />

            <Route
              path="*"
              element={<NotFoundPage />}
            />

          </Routes>

        </div>

        <Footer />

      </div>

    </BrowserRouter>
  );
}
