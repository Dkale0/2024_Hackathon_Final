import React from 'react';
import styled, { keyframes } from 'styled-components';
import turtleSprite from '../../assets/turtle-sprite.png'; // Ensure this path is correct

const SPRITE_WIDTH = 288; // Total width of the sprite sheet
const SPRITE_HEIGHT = 240; // Total height of the sprite sheet
const FRAME_WIDTH = 24; // Width of a single frame
const FRAME_HEIGHT = 24; // Height of a single frame
const FRAME_COUNT = 10; // Number of frames in the walking animation
const DEFAULT_ANIMATION_DURATION = 2; // Default duration of the animation in seconds (doubled)

const turtleAnimation = keyframes`
  0% { background-position: 0 -24px; }
  100% { background-position: -240px -24px; }
`;

const TurtleSprite = styled.div`
  width: ${FRAME_WIDTH}px;
  height: ${FRAME_HEIGHT}px;
  background-image: url(${turtleSprite});
  background-size: ${SPRITE_WIDTH}px ${SPRITE_HEIGHT}px;
  background-position: 0 -24px; // Start at the second row (walking animation)
  animation: ${turtleAnimation} ${props => props.animationDuration}s steps(${FRAME_COUNT}) infinite;
  position: absolute;
  z-index: 5;
`;

const TurtleAnimation = ({ position, animationDuration = DEFAULT_ANIMATION_DURATION }) => (
  <TurtleSprite 
    animationDuration={animationDuration}
    style={{ 
      left: `${position.x * 32}px`, 
      top: `${position.y * 32}px` 
    }} 
  />
);

export default TurtleAnimation;