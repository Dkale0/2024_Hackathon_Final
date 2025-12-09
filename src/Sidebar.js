import React from "react";
import "./CSS/Sidebar.css";

const Sidebar = ({ setSelectedCategory, selectedCategory, setSelectedComponent }) => {
  const categories = [
    "Favorites",
    "In Progress",
    "Completed",
    "Onboarding",
    "Training",
    "Skills",
    "Dashboard", // Add the Dashboard option
  ];

  return (
    <div className="sidebar-container">
      <ul>
        {categories.map((category) => (
          <li
            key={category}
            className={selectedCategory === category ? "active" : ""}
            onClick={() => {
              setSelectedCategory(category);
              // If the category is "Dashboard", set the selected component to "Dashboard"
              if (category === "Dashboard") {
                setSelectedComponent("Dashboard");
              } else {
                setSelectedComponent("ContentSection"); // For other categories, show the content section
              }
            }}
          >
            {category}
          </li>
        ))}
      </ul>
      <button className="create-button">Create New Module</button>
    </div>
  );
};

export default Sidebar;
