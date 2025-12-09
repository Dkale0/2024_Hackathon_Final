import React from "react";
import "./CSS/Card.css";

const Card = ({ title, description, isFavorite, progress, onFavorite, tags }) => {
  const MAX_TAGS_TO_SHOW = 3; // Set a limit for visible tags

  return (
    <div className="card">
      <div className="title-wrapper"> {/* New wrapper for title and button */}
        <h3>{title}</h3>
        <button
          className="favorite-btn"
          onClick={(e) => {
            e.stopPropagation();
            onFavorite();
          }}
        >
          {isFavorite ? "★" : "☆"}
        </button>
      </div>

      <p>{description}</p>

      {/* Render multiple tags */}
      <div className="tags-container">
        {tags.slice(0, MAX_TAGS_TO_SHOW).map((tag, index) => (
          <span className="tag" key={index}>{tag}</span>
        ))}
        {tags.length > MAX_TAGS_TO_SHOW && (
          <span className="tag more-tags">+{tags.length - MAX_TAGS_TO_SHOW} more</span> // Show how many more tags exist
        )}
      </div>

      {/* Progress Bar */}
      {progress > 0 && (
        <div className="progress-bar">
          <div className="progress" style={{ width: `${progress}%` }}></div>
        </div>
      )}

      <div className="card-footer">
        <span className="arrow"></span> {/* Down arrow indicating expandable content */}
      </div>
    </div>
  );
};

export default Card;
