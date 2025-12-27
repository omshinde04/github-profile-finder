import React, { useState } from "react";
import {
  FaGithub,
  FaBars,
  FaTimes,
  FaHome,
  FaBook,
  FaExternalLinkAlt,
} from "react-icons/fa";

function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("Home");

  const handleClick = (name) => {
    setActive(name);
    setOpen(false);
  };

  return (
    <nav
      className="navbar navbar-expand-lg sticky-top"
      style={{
        background: "#0d1117",
        borderBottom: "1px solid #21262d",
      }}
    >
      <div className="container-fluid px-4">

        {/* Brand */}
        <a
          className="navbar-brand d-flex align-items-center gap-2 text-white"
          href="#"
          onClick={() => handleClick("Home")}
        >
          <FaGithub size={28} color="#58a6ff" />
          <span className="fw-semibold fs-5">GitHub Finder</span>
        </a>

        {/* Animated Hamburger */}
        <button
          className="border-0 bg-transparent d-lg-none"
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation"
        >
          {open ? (
            <FaTimes size={26} color="white" />
          ) : (
            <FaBars size={26} color="white" />
          )}
        </button>

        {/* Navbar Content */}
        <div
          className={`collapse navbar-collapse ${open ? "show" : ""}`}
          style={{
            transition: "all 0.4s ease-in-out",
          }}
        >
          <ul className="navbar-nav ms-auto mb-3 mb-lg-0 gap-lg-4 text-center">

            {/* Home */}
            <li className="nav-item">
              <a
                className="nav-link d-flex align-items-center justify-content-center gap-2 fw-medium"
                style={{
                  color: active === "Home" ? "#58a6ff" : "white",
                  borderBottom:
                    active === "Home" ? "2px solid #58a6ff" : "none",
                  transition: "0.3s ease",
                }}
                href="#"
                onClick={() => handleClick("Home")}
              >
                <FaHome />
                Home
              </a>
            </li>

            {/* GitHub API */}
            <li className="nav-item">
              <a
                className="nav-link d-flex align-items-center justify-content-center gap-2 fw-medium"
                style={{
                  color: active === "API" ? "#58a6ff" : "white",
                  borderBottom:
                    active === "API" ? "2px solid #58a6ff" : "none",
                  transition: "0.3s ease",
                }}
                href="https://docs.github.com/en/rest"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => handleClick("API")}
              >
                <FaBook />
                GitHub API
              </a>
            </li>

            {/* Visit GitHub */}
            <li className="nav-item">
              <a
                className="btn d-flex align-items-center justify-content-center gap-2 fw-semibold px-4 py-2"
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  background: "#58a6ff",
                  color: "#0d1117",
                  borderRadius: "30px",
                  boxShadow: "0 0 12px rgba(88,166,255,0.4)",
                  transition: "0.3s ease",
                }}
                onMouseOver={(e) =>
                  (e.currentTarget.style.boxShadow =
                    "0 0 18px rgba(88,166,255,0.8)")
                }
                onMouseOut={(e) =>
                  (e.currentTarget.style.boxShadow =
                    "0 0 12px rgba(88,166,255,0.4)")
                }
                onClick={() => handleClick("GitHub")}
              >
                <FaExternalLinkAlt />
                Visit GitHub
              </a>
            </li>

          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
