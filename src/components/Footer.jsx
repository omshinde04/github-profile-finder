import React from "react";
import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaEnvelope,
  FaHeart,
} from "react-icons/fa";

function Footer() {
  return (
    <footer
      style={{
        background: "#0d1117",
        borderTop: "1px solid #21262d",
      }}
      className="mt-5 pt-5"
    >
      <div className="container">

        {/* Top Section */}
        <div className="row text-center text-md-start align-items-center">

          {/* Brand */}
          <div className="col-md-4 mb-4">
            <h5 className="text-white d-flex justify-content-center justify-content-md-start align-items-center gap-2">
              <FaGithub color="#58a6ff" />
              GitHub Profile Finder
            </h5>
            <p className="text-secondary small mt-2">
              Search and explore GitHub profiles with a modern, responsive,
              and developer-friendly interface.
            </p>
          </div>

          {/* Quick Links */}
          <div className="col-md-4 mb-4">
            <h6 className="text-white mb-3">Quick Links</h6>
            <ul className="list-unstyled">
              <li className="mb-2">
                <a href="#" className="footer-link">
                  Home
                </a>
              </li>
              <li className="mb-2">
                <a
                  href="https://docs.github.com/en/rest"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-link"
                >
                  GitHub API
                </a>
              </li>
              <li>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-link"
                >
                  Visit GitHub
                </a>
              </li>
            </ul>
          </div>

          {/* Social Links */}
          <div className="col-md-4 mb-4">
            <h6 className="text-white mb-3">Connect</h6>
            <div className="d-flex justify-content-center justify-content-md-start gap-3">

              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon"
              >
                <FaGithub />
              </a>

              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon"
              >
                <FaLinkedin />
              </a>

              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon"
              >
                <FaInstagram />
              </a>

              <a
                href="mailto:example@gmail.com"
                className="social-icon"
              >
                <FaEnvelope />
              </a>

            </div>
          </div>
        </div>

        {/* Divider */}
        <hr style={{ borderColor: "#21262d" }} />

        {/* Bottom Section */}
        <div className="text-center pb-3">
          <p className="text-secondary small mb-1">
            © {new Date().getFullYear()} GitHub Profile Finder
          </p>
          <p className="text-secondary small">
            Built with <FaHeart color="#58a6ff" /> using React & Bootstrap
          </p>
        </div>
      </div>

    
      <style>
        {`
          .footer-link {
            color: #8b949e;
            text-decoration: none;
            transition: 0.3s ease;
          }

          .footer-link:hover {
            color: #58a6ff;
            padding-left: 6px;
          }

          .social-icon {
            font-size: 22px;
            color: #8b949e;
            transition: 0.3s ease;
          }

          .social-icon:hover {
            color: #58a6ff;
            transform: translateY(-4px) scale(1.1);
          }
        `}
      </style>
    </footer>
  );
}

export default Footer;
