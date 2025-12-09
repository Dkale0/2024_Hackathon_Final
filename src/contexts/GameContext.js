import React, { createContext, useState, useContext } from 'react';

const GameContext = createContext();

export const GameProvider = ({ children }) => {
  const [gameState, setGameState] = useState({
    currentPosition: 0,
    checkpoints: [
      { position: 5, completed: false },
      { position: 10, completed: false },
      { position: 15, completed: false },
      { position: 20, completed: false }
    ],
    showMinigame: false
  });

  const updateGameState = (newState) => {
    setGameState(prevState => ({ ...prevState, ...newState }));
  };

  return (
    <GameContext.Provider value={{ gameState, updateGameState }}>
      {children}
    </GameContext.Provider>
  );
};

export const useGameContext = () => useContext(GameContext);