import React, { useEffect } from 'react';
import { GameProvider, useGameContext } from '../contexts/GameContext'; 
import IslandMap from '../components/map/IslandMap';

const MainGameContent = () => {
  const { gameState, updateGameState } = useGameContext();

  const handleKeyPress = (event) => {
    if (event.key === 'Enter') {
      const currentCheckpoint = gameState.checkpoints.find(
        cp => cp.position === gameState.currentPosition && !cp.completed
      );

      if (currentCheckpoint) {
        const adoGameWindow = window.open('/ado-game', 'ADOGame', 'width=1000,height=1200,resizable=yes');
        
        const handleMessage = (event) => {
          if (event.data === 'adoGameComplete') {
            const updatedCheckpoints = gameState.checkpoints.map(cp => 
              cp.position === gameState.currentPosition ? { ...cp, completed: true } : cp
            );
            updateGameState({ checkpoints: updatedCheckpoints });
            window.removeEventListener('message', handleMessage);
            adoGameWindow.close();
          }
        };

        window.addEventListener('message', handleMessage);
      }
    }
  };

  useEffect(() => {
    window.addEventListener('keydown', handleKeyPress);
    return () => {
      window.removeEventListener('keydown', handleKeyPress);
    };
  }, [gameState.currentPosition, gameState.checkpoints]);

  const handleMove = (newPosition) => {
    updateGameState({ currentPosition: newPosition });
  };

  return (
    <div>
      <IslandMap
        currentPosition={gameState.currentPosition}
        checkpoints={gameState.checkpoints}
        onMove={handleMove}
      />
    </div>
  );
};

const MainGame = () => (
  <GameProvider>
    <MainGameContent />
  </GameProvider>
);

export default MainGame;
