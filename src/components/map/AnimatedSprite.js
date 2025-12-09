import React, { useState, useEffect, useCallback } from 'react';
import styled, { keyframes } from 'styled-components';

const createSpriteAnimation = (frameCount, frameWidth) => keyframes`
  0% { background-position: 0px 0px; }
  100% { background-position: -${frameCount * frameWidth}px 0px; }
`;

const SpriteContainer = styled.div`
  width: ${props => props.frameWidth}px;
  height: ${props => props.frameHeight}px;
  background-image: url(${props => props.spriteSheet});
  background-size: ${props => props.frameCount * props.frameWidth}px ${props => props.frameHeight}px;
  animation: ${props => createSpriteAnimation(props.frameCount, props.frameWidth)} 
             ${props => props.animationDuration}s steps(${props => props.frameCount}) infinite;
  position: absolute;
  transition: top 0.2s, left 0.2s;
`;

const AnimatedSprite = ({ 
  spriteSheet, 
  path, 
  onPositionChange, 
  frameWidth = 32, 
  frameHeight = 32, 
  frameCount = 6, 
  animationDuration = 0.8,
  isPlayer = false,
  tileSize = 32
}) => {
  const [position, setPosition] = useState(0);

  const moveSprite = useCallback((direction) => {
    if (!isPlayer) return; // Only move if it's the player sprite
    setPosition((prevPosition) => {
      const currentTile = path[prevPosition];
      let nextPosition = prevPosition;

      // Find the next position in the specified direction
      for (let i = 0; i < path.length; i++) {
        const tile = path[i];
        switch (direction) {
          case 'left':
            if (tile.y === currentTile.y && tile.x === currentTile.x - 1) {
              nextPosition = i;
              break;
            }
            break;
          case 'right':
            if (tile.y === currentTile.y && tile.x === currentTile.x + 1) {
              nextPosition = i;
              break;
            }
            break;
          case 'up':
            if (tile.x === currentTile.x && tile.y === currentTile.y - 1) {
              nextPosition = i;
              break;
            }
            break;
          case 'down':
            if (tile.x === currentTile.x && tile.y === currentTile.y + 1) {
              nextPosition = i;
              break;
            }
            break;
        }
        if (nextPosition !== prevPosition) break;
      }

      if (nextPosition !== prevPosition) {
        onPositionChange(path[nextPosition]);
      }
      return nextPosition;
    });
  }, [path, onPositionChange, isPlayer]);

  useEffect(() => {
    if (!isPlayer) return; // Only add event listener if it's the player sprite
    
    const handleKeyDown = (event) => {
      switch(event.key) {
        case 'ArrowLeft':
          moveSprite('left');
          break;
        case 'ArrowRight':
          moveSprite('right');
          break;
        case 'ArrowUp':
          moveSprite('up');
          break;
        case 'ArrowDown':
          moveSprite('down');
          break;
        default:
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [moveSprite, isPlayer]);

  const currentTile = path[position];

  // Calculate offsets to center the sprite on the tile
  const offsetX = (tileSize - frameWidth) / 2;
  const offsetY = tileSize - frameHeight;

  return (
    <SpriteContainer
      spriteSheet={spriteSheet}
      frameWidth={frameWidth}
      frameHeight={frameHeight}
      frameCount={frameCount}
      animationDuration={animationDuration}
      style={{
        top: `${currentTile.y * tileSize + offsetY}px`,
        left: `${currentTile.x * tileSize + offsetX}px`,
      }}
    />
  );
};

export default AnimatedSprite;