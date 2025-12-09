import React, { useState, useEffect } from 'react';
import styled, { keyframes } from 'styled-components';
import treasureChestSprite from '../../assets/treasure-chest-sprite.png'; // Update this path as needed

const chestAnimation = keyframes`
  0% { background-position: 0 0; }
  100% { background-position: -256px 0; }
`;

const ChestContainer = styled.div`
  width: 64px;
  height: 64px;
  background-image: url(${treasureChestSprite});
  background-size: 256px 64px;
  animation: ${chestAnimation} 2s steps(4) forwards;
  animation-play-state: ${props => props.isOpening ? 'running' : 'paused'};
`;

const AnimatedTreasureChest = ({ isOpening }) => {
  const [animationComplete, setAnimationComplete] = useState(false);

  useEffect(() => {
    if (isOpening) {
      const timer = setTimeout(() => {
        setAnimationComplete(true);
      }, 2000); // Match this to the animation duration
      return () => clearTimeout(timer);
    }
  }, [isOpening]);

  return (
    <ChestContainer 
      isOpening={isOpening && !animationComplete} 
      style={{ backgroundPosition: animationComplete ? '-192px 0' : '' }}
    />
  );
};

export default AnimatedTreasureChest;