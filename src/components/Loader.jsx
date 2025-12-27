import React from "react";
import { FaGithub } from "react-icons/fa";

function Loader() {
  return (
    <div
      className="d-flex flex-column justify-content-center align-items-center my-5"
      style={{ minHeight: "200px" }}
    >
      <div className="loader-ring">
        <FaGithub size={36} color="#58a6ff" />
      </div>

      <p className="text-info fw-semibold mt-3">
        Fetching GitHub profile...
      </p>

      <style>
        {`
          .loader-ring {
            width: 90px;
            height: 90px;
            border-radius: 50%;
            border: 4px solid transparent;
            border-top: 4px solid #58a6ff;
            border-right: 4px solid #58a6ff;
            display: flex;
            align-items: center;
            justify-content: center;
            animation: spin 1.2s linear infinite;
            box-shadow: 0 0 20px rgba(88,166,255,0.6);
          }

          @keyframes spin {
            0% {
              transform: rotate(0deg);
            }
            100% {
              transform: rotate(360deg);
            }
          }
        `}
      </style>
    </div>
  );
}

export default Loader;
