import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Navbar from "./components/Navbar";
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
            element={<About />}
           />

          {/* Projects */}
           <Route 
            path="/projects"
            element={<Projects />}
          />

          {/* Experience */}
          <Route
            path="/experience"
            element={<Experience />}
          />

          {/* Research */}
          <Route 
            path="/research" 
            element={<Research />} 
          />

          {/* Certifications */}
          <Route
            path="/certifications"
            element={<Certifications />}
          />

          {/* Leadership */}
          <Route
           path="/leadership" 
           element={<Leadership />} 
          />

          {/* Education */}
          <Route 
            path="/education" 
            element={<Education />} 
          />

          {/* Contact */}
          <Route
            path="/contact"
            element={<Contact />}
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
