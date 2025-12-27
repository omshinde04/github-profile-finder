import React, { useEffect, useState } from "react";
import { FaBook, FaStar, FaCodeBranch } from "react-icons/fa";

function Repositories({ username }) {
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRepos = async () => {
      try {
        const res = await fetch(
          `https://api.github.com/users/${username}/repos?sort=updated&per_page=5`
        );
        const data = await res.json();
        setRepos(data);
      } catch (error) {
        console.error("Failed to load repos");
      } finally {
        setLoading(false);
      }
    };

    fetchRepos();
  }, [username]);

  if (loading) {
    return (
      <p className="text-secondary text-center mt-3">
        Loading repositories...
      </p>
    );
  }

  return (
    <div className="mt-4 text-start">
      <h6 className="text-white mb-3">
        <FaBook className="me-2 text-info" />
        Top Repositories
      </h6>

      {repos.length === 0 && (
        <p className="text-secondary small">No repositories found.</p>
      )}

      <div className="list-group">
        {repos.map((repo) => (
          <a
            key={repo.id}
            href={repo.html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="list-group-item list-group-item-action"
            style={{
              background: "#161b22",
              border: "1px solid #21262d",
              color: "white",
            }}
          >
            <div className="d-flex justify-content-between align-items-center">
              <strong>{repo.name}</strong>
              <span className="text-secondary small">
                <FaStar className="me-1" />
                {repo.stargazers_count}
              </span>
            </div>

            {repo.description && (
              <p className="text-secondary small mb-1">
                {repo.description}
              </p>
            )}

            <small className="text-secondary">
              <FaCodeBranch className="me-1" />
              {repo.language || "N/A"}
            </small>
          </a>
        ))}
      </div>
    </div>
  );
}

export default Repositories;
