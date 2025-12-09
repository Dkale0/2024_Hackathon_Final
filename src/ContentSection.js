import React, { useState, useEffect } from "react";
import Card from "./Card";
import "./CSS/ContentSection.css";

const ContentSection = ({ category, modules, toggleFavorite, startModule, selectedComponent }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredModules, setFilteredModules] = useState(modules);

  useEffect(() => {
    // Reset search term when the category changes
    setSearchTerm('');
  }, [category]);

  useEffect(() => {
    // Filter modules based on search term
    const filtered = modules.filter(module => 
      module.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      module.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (module.tags && module.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))) // Check tags for matches
    );
    setFilteredModules(filtered);
  }, [searchTerm, modules]);

  let displayedModules = [];

  if (category === "Favorites") {
    displayedModules = filteredModules.filter(module => module.isFavorite);
  } else if (category === "In Progress") {
    displayedModules = filteredModules.filter(module => module.progress > 0 && module.progress < 100);
  } else if (category === "Completed") {
    displayedModules = filteredModules.filter(module => module.progress === 100);
  } else {
    displayedModules = filteredModules.filter(module => module.category === category);
  }

  const handleSearch = (event) => {
    const value = event.target.value;
    setSearchTerm(value);
  };

  return (
    <div className="content-section">
      {/* Render title and search bar only if the selected component is not Dashboard */}
      {selectedComponent !== "Dashboard" && (
        <>
          <h2>{category}</h2>
          <input 
            type="text"
            placeholder="Search..."
            value={searchTerm}
            onChange={handleSearch}
          />
        </>
      )}
      <div className="card-container">
        {displayedModules.map((module) => (
          <div key={module.id} onClick={() => startModule(module.id)}>
            <Card
              title={module.title}
              description={module.description}
              isFavorite={module.isFavorite}
              progress={module.progress}
              onFavorite={() => toggleFavorite(module.id)}
              tags={module.tags} 
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default ContentSection;
