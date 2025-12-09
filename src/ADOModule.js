import React, { useEffect, useState } from "react";
import "./CSS/ADOModule.css";

const ADOModule = ({ module, onBack, toggleFavorite }) => {
  const [achievements, setAchievements] = useState([]);
  const [leaderboard, setLeaderboard] = useState([]);
  const [simulatedProgress, setSimulatedProgress] = useState(module.progress);

  useEffect(() => {
    const fetchModuleData = async () => {
      try {
        const response = await fetch(`/resources/modules/module${module.id}.json`);
        if (!response.ok) {
          throw new Error(`Error fetching module data: ${response.status}`);
        }
        const data = await response.json();
        setAchievements(data.achievements || []);
        setLeaderboard(data.leaderboard || []);
      } catch (error) {
        console.error("Error loading module data:", error);
      }
    };

    fetchModuleData();
  }, [module.id]);

  useEffect(() => {
    const handleGameProgress = (event) => {
      if (event.data && event.data.type === 'moduleProgress') {
        setSimulatedProgress(event.data.progress);
      }
    };

    window.addEventListener('message', handleGameProgress);

    return () => {
      window.removeEventListener('message', handleGameProgress);
    };
  }, []);

  const handleLaunch = () => {
    // Open the MainGame in a new window
    window.open("/main-game", "_blank", "width=1600,height=1200");
  };

  return (
    <div className="module-page">
      <div className="module-header">
        <h2>{module.title}</h2>
        <button
          className="favorite-btn-transition"
          onClick={() => toggleFavorite(module.id)}
        >
          {module.isFavorite ? "★" : "☆"}
        </button>
      </div>
      <p>{module.description}</p>

      {/* Tags */}
      <div className="tags-container">
        {module.tags.map((tag, index) => (
          <span key={index} className="tag">{tag}</span>
        ))}
      </div>

      {/* Progress Bar */}
      <div className="progress-bar-container">
        <span>Progress: {simulatedProgress}%</span>
        <div className="progress-bar">
          <div className="progress" style={{ width: `${simulatedProgress}%` }}></div>
        </div>
      </div>

      {/* Buttons */}
      <div className="button-container">
        <button onClick={onBack}>Back to Modules</button>
        <button onClick={handleLaunch}>Launch Module</button>
      </div>

      {/* Achievements */}
      <div className="achievements">
        <h3>Achievements</h3>
        <div className="achievements-list">
          {achievements.length > 0 ? (
            achievements.map((achievement, index) => (
              <div className="achievement-card" key={index}>
                <strong className="achievement-title">{achievement.name}</strong>
                <p className="achievement-desc">{achievement.desc}</p>
              </div>
            ))
          ) : (
            <div>No achievements available.</div>
          )}
        </div>
      </div>

      {/* Leaderboard */}
      <div className="leaderboard">
        <h3>Leaderboard</h3>
        {leaderboard.length > 0 ? (
          <table className="leaderboard-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Score</th>
              </tr>
            </thead>
            <tbody>
              {leaderboard.map((entry, index) => (
                <tr key={index}>
                  <td>{entry.name}</td>
                  <td>{entry.score}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div>No leaderboard data available.</div>
        )}
      </div>
    </div>
  );
};

export default ADOModule;