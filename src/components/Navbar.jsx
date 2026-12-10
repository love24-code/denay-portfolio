
import { useState, useEffect } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";

import ThemeToggle from "./ThemeToggle";
import "../styles/navbar.css";

const navigationLinks = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Projects", path: "/projects" },
  { name: "Experience", path: "/experience" },
  { name: "Research", path: "/research" },
  { name: "Certifications", path: "/certifications" },
  { name: "Leadership", path: "/leadership" },
  { name: "Education", path: "/education" },
  { name: "Contact", path: "/contact" },
];

// Reset navigation state when the route changes
export default function Navbar() {
  const location = useLocation();

  return <NavbarContent key={location.pathname} />;
}

// Navigation content and mobile menu state
function NavbarContent() {
  const [menuOpen, setMenuOpen] = useState(false);

  // Close the mobile menu
  function closeMenu() {
    setMenuOpen(false);
  }

  // Close the mobile menu using Escape
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <header className="navbar">
      <div className="navbar-container">

        {/* Personal Branding */}
        <Link
          to="/"
          className="navbar-brand"
          aria-label="Denay Stokely homepage"
          onClick={closeMenu}
        >
          <span className="brand-initials">DS.</span>
          <span className="brand-name">Denay Stokely</span>
        </Link>

        {/* Navigation Links */}
        <nav
          id="primary-navigation"
          className={`navbar-links ${menuOpen ? "open" : ""}`}
          aria-label="Main navigation"
        >
          {navigationLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === "/"}
              onClick={closeMenu}
              className={({ isActive }) =>
                `nav-link ${isActive ? "active" : ""}`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </nav>

        {/* Navigation Controls */}
        <div className="navbar-actions">

          <ThemeToggle />

          {/* Mobile Menu Button */}
          <button
            type="button"
            className="mobile-menu-toggle"
            onClick={() =>
              setMenuOpen((previous) => !previous)
            }
            aria-label={
              menuOpen
                ? "Close navigation menu"
                : "Open navigation menu"
            }
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
          >
            {menuOpen ? (
              <X size={26} aria-hidden="true" />
            ) : (
              <Menu size={26} aria-hidden="true" />
            )}
          </button>

        </div>
      </div>
    </header>
  );
}
