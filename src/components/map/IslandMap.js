import React, { useState, useMemo, useEffect, useRef, useCallback } from 'react';
import styled, { keyframes } from 'styled-components';
import groundTileSet from '../../assets/GroundTileSet.png';
import waterTile from '../../assets/water.gif';
import Tree from './Tree';
import darkGreenTreeSprite from '../../assets/DarkGreenTree.png';
import lightGreenTreeSprite from '../../assets/LightGreenTree.png';
import brightGreenTreeSprite from '../../assets/BrightGreenTree.png';
import AnimatedSprite from './AnimatedSprite';
import bunnySprite from '../../assets/bunny-sprite.png'; // You'll need to add this sprite
import birdSprite from '../../assets/BirdWalk.png'; // Renamed from spriteSheetUrl
import treasureChestSprite from '../../assets/treasure-chest-sprite.png';
import FireworksDisplay from './FireworksDisplay';
import rockImage from '../../assets/rock.png';
import TurtleAnimation from './TurtleAnimation';

const MapContainer = styled.div`
  position: relative;
  width: 100vw;
  height: 100vh;
  overflow: hidden;
`;

const WaterBackground = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-image: url(${waterTile});
  background-size: 200px 200px;
  background-repeat: repeat;
  image-rendering: pixelated;
`;

const IslandContainer = styled.div`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  display: grid;
  grid-template-columns: repeat(40, 32px);
  grid-template-rows: repeat(30, 32px);
  gap: 0px;
`;

const Tile = styled.div`
  width: 32px;
  height: 32px;
  background-image: url(${groundTileSet});
  background-size: 256px 128px;
  background-position: ${props => `-${props.tileX}px -${props.tileY}px`};
  image-rendering: pixelated;
`;

const Checkpoint = styled.div`
  position: absolute;
  width: 32px;
  height: 32px;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 24px;
  font-weight: bold;
  color: ${props => props.completed ? 'green' : 'red'};
`;

const BirdDecoration = styled(AnimatedSprite)`
  position: absolute;
  z-index: 5;
`;

const CelebrationText = styled.div`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  text-align: center;
  z-index: 100;

  .module-completed {
    font-size: 48px;
    font-weight: bold;
    color: gold;
    text-shadow: 2px 2px 4px rgba(0,0,0,0.5);
    margin-bottom: 10px;
  }

  .congratulations {
    font-size: 64px;
    font-weight: bold;
    color: gold;
    text-shadow: 3px 3px 6px rgba(0,0,0,0.6);
  }
`;

const Rock = styled.div`
  width: 48px;
  height: 48px;
  background-image: url(${rockImage});
  background-size: contain;
  background-repeat: no-repeat;
  position: absolute;
`;

const chestAnimation = keyframes`
  0% { background-position: 0 0; }
  100% { background-position: -256px 0; }
`;

const AnimatedTreasureChest = styled.div`
  width: 64px;
  height: 64px;
  background-image: url(${treasureChestSprite});
  background-size: 256px 64px;
  animation: ${chestAnimation} 2s steps(4) forwards;
  animation-play-state: ${props => props.isOpening ? 'running' : 'paused'};
`;

const ExitButton = styled.button`
  position: absolute;
  bottom: 250px;
  right: 550px;
  padding: 15px 30px;
  font-size: 24px;
  background-color: gold;
  color: black;
  border: none;
  border-radius: 10px;
  cursor: pointer;
  z-index: 1000;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
  transition: all 0.3s ease;

  &:hover {
    background-color: gold;
    color: black;
    transform: scale(1.05);
  }

  &:active {
    transform: scale(0.95);
  }
`;

const IslandMap = ({ onMove }) => {
  const mapRef = useRef(null);
  const [playerPosition, setPlayerPosition] = useState({ x: 0, y: 0 });
  const [checkpoints, setCheckpoints] = useState([]);
  const [gameCompleted, setGameCompleted] = useState(false);
  const [isChestOpening, setIsChestOpening] = useState(false);
  const [turtlePosition, setTurtlePosition] = useState({ x: 0, y: 0 });
  const [turtlePathIndex, setTurtlePathIndex] = useState(0);

  const mapLayout = useMemo(() => {
    const generateIslandShape = () => {
      const shape = Array(30).fill().map(() => Array(40).fill(0));
      const centerX = 20, centerY = 15;
      const radiusX = 18, radiusY = 13;

      for (let y = 0; y < 30; y++) {
        for (let x = 0; x < 40; x++) {
          const dx = (x - centerX) / radiusX;
          const dy = (y - centerY) / radiusY;
          const distance = dx * dx + dy * dy;
          if (distance <= 1 + (Math.random() * 0.2 - 0.1)) {
            shape[y][x] = 1;
          }
        }
      }
      return shape;
    };

    const generatePath = (shape) => {
      let path = [];
      let x = 0;
      let y = Math.floor(Math.random() * 30);
      
      while (x < 40) {
        if (shape[y][x] === 1) {
          path.push({x, y});
          
          let nextMove = Math.random() < 0.7 ? 'right' : 'vertical';
          
          if (nextMove === 'right') {
            x++;
          } else {
            let newY = y + (Math.random() < 0.5 ? 1 : -1);
            if (newY >= 0 && newY < 30 && shape[newY][x] === 1) {
              path.push({x, y: newY});
              y = newY;
            } else {
              x++;
            }
          }
        } else {
          let nearestLand = Infinity;
          let newY = y;
          for (let i = 0; i < 30; i++) {
            if (shape[i][x] === 1) {
              let distance = Math.abs(i - y);
              if (distance < nearestLand) {
                nearestLand = distance;
                newY = i;
              }
            }
          }
          y = newY;
          x++;
        }
      }
      return path;
    };

    const islandShape = generateIslandShape();
    const path = generatePath(islandShape);

    // Generate 3 checkpoints
    const pathLength = path.length;
    const generatedCheckpoints = [1, 2, 3].map((multiplier) => {
      const index = Math.floor((multiplier * pathLength) / 4);
      return {
        id: multiplier - 1,
        position: path[index],
        completed: false
      };
    });

    setCheckpoints(generatedCheckpoints);

    return {
      tiles: islandShape.map((row, y) => 
        row.map((isLand, x) => {
          if (!isLand) return { type: 'water' };
          const isPath = path.some(p => p.x === x && p.y === y);
          if (isPath) return { type: 'path', x, y };
          return { type: Math.random() < 0.95 ? 'grass' : 'flower' };
        })
      ),
      path: path,
      checkpoints: generatedCheckpoints,
      finishLine: path[path.length - 1]
    };
  }, []);

  const getTileCoords = (type) => {
    switch (type) {
      case 'grass':
        return { tileX: 32, tileY: 0 };
      case 'flower':
        return { tileX: 64, tileY: 0 };
      case 'path':
        return { tileX: 32, tileY: 64 };
      default:
        return { tileX: 32, tileY: 0 };
    }
  };

  const treeSprites = [darkGreenTreeSprite, lightGreenTreeSprite, brightGreenTreeSprite];

  const trees = useMemo(() => {
    const positions = [];
    const maxAttempts = 2000;
    let attempts = 0;

    const isNearPath = (row, col) => {
      for (let dy = -1; dy <= 1; dy++) {
        for (let dx = -1; dx <= 1; dx++) {
          const newRow = row + dy;
          const newCol = col + dx;
          if (
            newRow >= 0 && newRow < 30 && 
            newCol >= 0 && newCol < 40 &&
            mapLayout.tiles[newRow][newCol].type === 'path'
          ) {
            return true;
          }
        }
      }
      return false;
    };
    

    while (positions.length < 50 && attempts < maxAttempts) {
      const row = Math.floor(Math.random() * 30);
      const col = Math.floor(Math.random() * 40);

      if (
        mapLayout.tiles[row][col].type !== 'water' &&
        mapLayout.tiles[row][col].type !== 'path' &&
        !isNearPath(row, col) &&
        !positions.some(p => Math.abs(p.row - row) < 2 && Math.abs(p.col - col) < 2)
      ) {
        positions.push({ row, col });
      }

      attempts++;
    }

    return positions.map(pos => ({
      top: pos.row * 32,
      left: pos.col * 32,
      sprite: treeSprites[Math.floor(Math.random() * treeSprites.length)]
    }));
  }, [mapLayout]);

  const rocks = useMemo(() => {
    const positions = [];
    const maxAttempts = 1000;
    let attempts = 0;

    while (positions.length < 15 && attempts < maxAttempts) {
      const row = Math.floor(Math.random() * 30);
      const col = Math.floor(Math.random() * 40);

      if (
        mapLayout.tiles[row][col].type !== 'water' &&
        mapLayout.tiles[row][col].type !== 'path' &&
        !trees.some(tree => tree.top === row * 32 && tree.left === col * 32) &&
        !positions.some(p => Math.abs(p.row - row) < 2 && Math.abs(p.col - col) < 2) &&
        !checkpoints.some(cp => cp.position.x === col && cp.position.y === row) &&
        !(col === mapLayout.finishLine.x && row === mapLayout.finishLine.y)
      ) {
        positions.push({ row, col });
      }

      attempts++;
    }

    return positions;
  }, [mapLayout, trees, checkpoints]);


  const birds = useMemo(() => {
    const positions = [];
    for (let i = 0; i < 2; i++) { // Add 5 birds as decoration
      const x = Math.floor(Math.random() * 40);
      const y = Math.floor(Math.random() * 30);
      positions.push({ x, y });
    }
    return positions;
  }, []);

  const handleExitModule = useCallback(() => {
    // Send message to parent window with progress
    window.opener.postMessage({ type: 'moduleProgress', progress: 100 }, '*');

    // Close the game window
    window.close();
  }, []);


  const handleKeyDown = useCallback((event) => {
    if (event.key === 'Enter') {
      console.log('Enter pressed. Player position:', playerPosition);
      const currentCheckpoint = checkpoints.find(
        cp => cp.position.x === playerPosition.x && cp.position.y === playerPosition.y && !cp.completed
      );
      console.log('Current checkpoint:', currentCheckpoint);
      if (currentCheckpoint) {
        console.log('Opening ADO game');
        const adoGameWindow = window.open('/ado-game', 'ADOGame', 'width=800,height=600');
        
        // Added: Event listener for ADO game completion
        const handleMessage = (event) => {
          if (event.data === 'adoGameComplete') {
            completeCheckpoint(currentCheckpoint.id);
            window.removeEventListener('message', handleMessage);
          }
        };

        // Added: Event listener for ADO game window close
        const handleWindowClose = () => {
          completeCheckpoint(currentCheckpoint.id);
          window.removeEventListener('message', handleMessage);
        };

        window.addEventListener('message', handleMessage);
        adoGameWindow.addEventListener('beforeunload', handleWindowClose);
      }

      // Existing chest opening logic - no changes
      if (
        playerPosition.x === mapLayout.finishLine.x &&
        playerPosition.y === mapLayout.finishLine.y &&
        checkpoints.every(cp => cp.completed)
      ) {
        setIsChestOpening(true);
        setTimeout(() => {
          setGameCompleted(true);
        }, 2000);
      }
    }
  }, [playerPosition, checkpoints, mapLayout.finishLine]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [handleKeyDown]);

    // Added: Function to complete a checkpoint
    const completeCheckpoint = useCallback((checkpointId) => {
      setCheckpoints(prevCheckpoints => 
        prevCheckpoints.map(cp => 
          cp.id === checkpointId ? { ...cp, completed: true } : cp
        )
      );
    }, []);

  const handlePositionChange = useCallback((newPosition) => {
    console.log('Player moved to:', newPosition);
    setPlayerPosition(newPosition);
    onMove(newPosition);
  }, [onMove]);

  useEffect(() => {
    const mapElement = mapRef.current;
    if (mapElement) {
      mapElement.focus();
      mapElement.addEventListener('keydown', handleKeyDown);
    }

    // Set initial turtle position to the start of the path
    if (mapLayout.path.length > 0) {
      setTurtlePosition(mapLayout.path[0]);
    }

    // Move turtle every 2 seconds
    const turtleInterval = setInterval(() => {
      setTurtlePathIndex((prevIndex) => {
        const nextIndex = prevIndex + 1;
        if (nextIndex < mapLayout.path.length) {
          setTurtlePosition(mapLayout.path[nextIndex]);
          return nextIndex;
        }
        return prevIndex;
      });
    }, 3000);

    return () => {
      if (mapElement) {
        mapElement.removeEventListener('keydown', handleKeyDown);
      }
      clearInterval(turtleInterval);
    };
  }, [mapLayout.path]);

  // ... rest of your component logic

  return (
    <MapContainer ref={mapRef} tabIndex="0">
      <WaterBackground />
      <IslandContainer>
        {mapLayout.tiles.map((row, rowIndex) => 
          row.map((tile, colIndex) => (
            tile.type !== 'water' && (
              <Tile 
                key={`${rowIndex}-${colIndex}`}
                {...getTileCoords(tile.type)}
                style={{
                  gridColumn: colIndex + 1,
                  gridRow: rowIndex + 1,
                }}
              />
            )
          ))
        )}
        {trees.map((tree, index) => (
          <Tree 
            key={`tree-${index}`}
            top={`${tree.top}px`} 
            left={`${tree.left}px`} 
            sprite={tree.sprite} 
          />
        ))}
        {rocks.map((rock, index) => (
          <Rock
            key={`rock-${index}`}
            style={{
              top: `${rock.row * 32}px`,
              left: `${rock.col * 32}px`,
              zIndex: 5
            }}
          />
        ))}
        {checkpoints.map((checkpoint, index) => (
          <Checkpoint
            key={`checkpoint-${index}`}
            style={{
              top: `${checkpoint.position.y * 32}px`,
              left: `${checkpoint.position.x * 32}px`,
            }}
            completed={checkpoint.completed}
          >
            {checkpoint.completed ? '✓' : 'X'}
          </Checkpoint>
        ))}
        <AnimatedTreasureChest 
          isOpening={isChestOpening}
          style={{
            position: 'absolute',
            top: `${mapLayout.finishLine.y * 32 - 32}px`,
            left: `${mapLayout.finishLine.x * 32 - 16}px`,
            zIndex: 10
          }}
        />
        <TurtleAnimation position={turtlePosition} animationDuration={2} />
        
        {birds.map((bird, index) => (
          <BirdDecoration
            key={`bird-${index}`}
            spriteSheet={birdSprite}
            path={[{ x: bird.x, y: bird.y }]}
            frameWidth={32}  // Adjust if different from default
            frameHeight={32} // Adjust if different from default
            frameCount={6}   // Adjust based on the number of frames in your bird animation
            animationDuration={0.8} // Adjust if needed
            style={{
              top: `${bird.y * 32}px`,
              left: `${bird.x * 32}px`,
            }}
          />
        ))}
        
        <AnimatedSprite 
          spriteSheet={bunnySprite} 
          path={mapLayout.path} 
          onPositionChange={handlePositionChange}
          frameWidth={48}  // Adjust based on your bunny sprite sheet
          frameHeight={48} // Adjust based on your bunny sprite sheet
          frameCount={8}   // Adjust based on the number of frames in your bunny animation
          animationDuration={0.6} // Adjust to make the animation faster or slower
          isPlayer={true}
          tileSize={32} // Make sure this matches your tile size
        />
        
        {gameCompleted && (
          <>
            <CelebrationText>
              <div className="module-completed">Module Completed</div>
              <div className="congratulations">Congratulations!!!</div>
            </CelebrationText>
            <FireworksDisplay />
            <ExitButton onClick={handleExitModule}>Exit Module</ExitButton>
          </>
        )}
      </IslandContainer>
    </MapContainer>
  );
};

export default IslandMap;