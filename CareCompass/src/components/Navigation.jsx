import React from "react";
import { Link, useLocation } from "react-router-dom";

function Navigation() {
  const location = useLocation();

  return (
    <nav
      style={{
        background: "#2c3e50",
        padding: "1rem 0",
        marginBottom: "2rem",
      }}
    >
      <div className="container">
        <div
          style={{
            display: "flex",
            gap: "2rem",
            alignItems: "center",
          }}
        >
          <Link
            to="/"
            style={{
              color: "white",
              textDecoration: "none",
              fontSize: "1.5rem",
              fontWeight: "bold",
            }}
          >
            💝 Cancer Support
          </Link>
          <div style={{ display: "flex", gap: "1rem" }}>
            <Link
              to="/"
              style={{
                color: location.pathname === "/" ? "#3498db" : "white",
                textDecoration: "none",
                padding: "0.5rem 1rem",
                borderRadius: "5px",
                backgroundColor:
                  location.pathname === "/"
                    ? "rgba(255,255,255,0.1)"
                    : "transparent",
              }}
            >
              Dashboard
            </Link>
            <Link
              to="/donations"
              style={{
                color: location.pathname === "/donations" ? "#3498db" : "white",
                textDecoration: "none",
                padding: "0.5rem 1rem",
                borderRadius: "5px",
                backgroundColor:
                  location.pathname === "/donations"
                    ? "rgba(255,255,255,0.1)"
                    : "transparent",
              }}
            >
              All Donations
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navigation;
