import React from "react";
import {
  FaGithub,
  FaUsers,
  FaUserFriends,
  FaBook,
  FaLink,
  FaMapMarkerAlt,
  FaBuilding,
  FaCalendarAlt,
  FaCheckCircle,
} from "react-icons/fa";
import Repositories from "./Repositories";

function ProfileCard({ user }) {
  return (
    <div className="container my-5">
      <div
        className="mx-auto p-4 p-md-5"
        style={{
          maxWidth: "900px",
          background: "linear-gradient(145deg, #0d1117, #161b22)",
          border: "1px solid #21262d",
          borderRadius: "22px",
          boxShadow: "0 0 40px rgba(88,166,255,0.18)",
          animation: "fadeUp 0.6s ease",
        }}
      >
       
        <div className="row align-items-center text-center text-md-start">

          {/* Avatar */}
          <div className="col-md-4 mb-4 mb-md-0 text-center">
            <img
              src={user.avatar_url}
              alt={user.login}
              className="rounded-circle"
              width="150"
              height="150"
              style={{
                border: "5px solid #58a6ff",
                boxShadow: "0 0 25px rgba(88,166,255,0.6)",
              }}
            />
          </div>

          {/* Basic Info */}
          <div className="col-md-8">
            <h3 className="text-white mb-1 d-flex align-items-center justify-content-center justify-content-md-start gap-2">
              {user.name || "No Name"}
              <FaCheckCircle color="#58a6ff" size={18} />
            </h3>

            <span
              className="badge mb-2"
              style={{
                background: "#21262d",
                color: "#58a6ff",
              }}
            >
              @{user.login}
            </span>

            {user.bio && (
              <p className="text-light mt-2">
                {user.bio}
              </p>
            )}

            {/* Extra Info */}
            <div className="text-secondary small mt-3">
              {user.location && (
                <div className="mb-1">
                  <FaMapMarkerAlt className="me-2" />
                  {user.location}
                </div>
              )}
              {user.company && (
                <div className="mb-1">
                  <FaBuilding className="me-2" />
                  {user.company}
                </div>
              )}
              <div>
                <FaCalendarAlt className="me-2" />
                Joined {new Date(user.created_at).toDateString()}
              </div>
            </div>
          </div>
        </div>

        {/* ================= STATS SECTION ================= */}
        <div className="row text-center mt-5 g-3">

          {[
            {
              icon: <FaBook />,
              value: user.public_repos,
              label: "Repositories",
            },
            {
              icon: <FaUsers />,
              value: user.followers,
              label: "Followers",
            },
            {
              icon: <FaUserFriends />,
              value: user.following,
              label: "Following",
            },
          ].map((item, index) => (
            <div className="col-12 col-md-4" key={index}>
              <div
                className="p-3 h-100"
                style={{
                  background: "#161b22",
                  borderRadius: "16px",
                  border: "1px solid #21262d",
                  transition: "0.3s ease",
                }}
              >
                <div className="text-info fs-4 mb-1">
                  {item.icon}
                </div>
                <h5 className="text-white mb-0">
                  {item.value}
                </h5>
                <small className="text-secondary">
                  {item.label}
                </small>
              </div>
            </div>
          ))}

        </div>

        {/* ================= BUTTON ================= */}
        <div className="text-center mt-4">
          <a
            href={user.html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn d-inline-flex align-items-center gap-2 fw-semibold px-4 py-2"
            style={{
              background: "#58a6ff",
              color: "#0d1117",
              borderRadius: "30px",
              boxShadow: "0 0 18px rgba(88,166,255,0.6)",
              transition: "0.3s ease",
            }}
            onMouseOver={(e) =>
              (e.currentTarget.style.boxShadow =
                "0 0 28px rgba(88,166,255,0.9)")
            }
            onMouseOut={(e) =>
              (e.currentTarget.style.boxShadow =
                "0 0 18px rgba(88,166,255,0.6)")
            }
          >
            <FaGithub />
            View GitHub Profile
            <FaLink />
          </a>
        </div>

        {/* ================= REPOSITORIES ================= */}
        <div className="mt-5">
          <Repositories username={user.login} />
        </div>
      </div>

      {/* ================= ANIMATION ================= */}
      <style>
        {`
          @keyframes fadeUp {
            from {
              opacity: 0;
              transform: translateY(30px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
        `}
      </style>
    </div>
  );
}

export default ProfileCard;
