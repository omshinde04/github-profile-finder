import React from "react";
import { FaExclamationTriangle } from "react-icons/fa";

function ErrorCard({ message }) {
  return (
    <div className="container my-4">
      <div
        className="card mx-auto text-center p-4"
        style={{
          maxWidth: "480px",
          background: "#0d1117",
          border: "1px solid #da3633",
          borderRadius: "16px",
          animation: "shakeFade 0.5s ease",
        }}
      >
        <FaExclamationTriangle
          size={40}
          color="#da3633"
          className="mb-3"
        />

        <h5 className="text-danger fw-semibold">
          Oops! Something went wrong
        </h5>

        <p className="text-secondary small mt-2">
          {message || "Unable to fetch the GitHub profile."}
        </p>

        <p className="text-secondary small">
          Please check the username and try again.
        </p>
      </div>

      <style>
        {`
          @keyframes shakeFade {
            0% {
              opacity: 0;
              transform: translateX(-10px);
            }
            50% {
              transform: translateX(10px);
            }
            100% {
              opacity: 1;
              transform: translateX(0);
            }
          }
        `}
      </style>
    </div>
  );
}

export default ErrorCard;
