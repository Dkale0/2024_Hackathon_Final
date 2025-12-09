import React from 'react';
import styled, { keyframes } from 'styled-components';

// Constants based on the provided image specifications
const SPRITE_WIDTH = 1024; // Total width of the sprite sheet
const SPRITE_HEIGHT = 64;  // Height of the sprite sheet
const FRAME_COUNT = 16;    // Number of frames (trees) in the image
const FRAME_WIDTH = SPRITE_WIDTH / FRAME_COUNT; // Width of a single frame
const ANIMATION_DURATION = 1; // Duration of the animation in seconds (adjust as needed)

const treeAnimation = keyframes`
  0% { background-position: 0 0; }
  100% { background-position: -${SPRITE_WIDTH}px 0; }
`;

const TreeSprite = styled.div`
  width: ${FRAME_WIDTH}px;
  height: ${SPRITE_HEIGHT}px;
  background-image: url(${props => props.sprite});
  background-repeat: no-repeat;
  background-size: ${SPRITE_WIDTH}px ${SPRITE_HEIGHT}px;
  animation: ${treeAnimation} ${ANIMATION_DURATION}s steps(${FRAME_COUNT}) infinite;
  position: absolute;
  z-index: 10;
`;

const Tree = ({ top, left, sprite }) => (
  <TreeSprite style={{ top, left }} sprite={sprite} />
);

export default Tree;