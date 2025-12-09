import React from "react";
import { Link } from "react-router-dom"; // Import Link from react-router-dom
import "./CSS/Header.css";

function Header({ userName }) {
  return (
    <div className="header">
      <div className="welcome-text">
        Welcome, {userName}!
      </div>
      <div className="arcade-title-container">
        <div className="arcade-title">
          {/* Make the arcade title clickable */}
          <Link to="/" className="arcade-title-link">
            <span className="arcade-fun">Huntington</span>
            <span className="arcade-ar">AR</span>
            <span className="arcade-cade">cade</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Header;
