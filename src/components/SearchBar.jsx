import React, { useState } from "react";
import { FaSearch, FaUser } from "react-icons/fa";

function SearchBar({ onSearch }) {
  const [username, setUsername] = useState("");
  const [focus, setFocus] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!username.trim()) return;
    onSearch(username.trim());
  };

  return (
    <div className="container my-5">
      <form
        onSubmit={handleSubmit}
        className="mx-auto p-4 shadow"
        style={{
          maxWidth: "600px",
          background: "#0d1117",
          borderRadius: "16px",
          border: "1px solid #21262d",
          transition: "0.3s ease",
        }}
      >
        <h4 className="text-center text-white mb-4">
          <FaUser className="me-2 text-info" />
          Find GitHub Profile
        </h4>

        <div
          className="d-flex align-items-center gap-2 px-3 py-2"
          style={{
            background: "#161b22",
            borderRadius: "12px",
            border: focus
              ? "1px solid #58a6ff"
              : "1px solid #30363d",
            transition: "0.3s ease",
          }}
        >
          <FaSearch color="#8b949e" />

          <input
            type="text"
            className="form-control bg-transparent border-0 text-white"
            placeholder="Enter GitHub username..."
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            onFocus={() => setFocus(true)}
            onBlur={() => setFocus(false)}
            style={{
              boxShadow: "none",
            }}
          />

          <button
            type="submit"
            className="btn fw-semibold px-4"
            disabled={!username.trim()}
            style={{
              background: "#58a6ff",
              color: "#0d1117",
              borderRadius: "30px",
              opacity: username.trim() ? 1 : 0.6,
              transition: "0.3s ease",
            }}
          >
            Search
          </button>
        </div>

        <p className="text-secondary small text-center mt-3 mb-0">
          Press <b>Enter</b> or click <b>Search</b>
        </p>
      </form>
    </div>
  );
}

export default SearchBar;
