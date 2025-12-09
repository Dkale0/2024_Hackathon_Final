import React, { useState, useEffect } from 'react';
import styled, { keyframes } from 'styled-components';

const shoot = keyframes`
  0% { transform: translateY(0) scale(1); }
  100% { transform: translateY(var(--final-y)) scale(0.5); }
`;

const explode = keyframes`
  0% { transform: scale(0); opacity: 1; }
  100% { transform: scale(1); opacity: 0; }
`;

const FireworkShell = styled.div`
  position: absolute;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background-color: #ffaa00;
  animation: ${shoot} 1s ease-out forwards;
`;

const FireworkParticle = styled.div`
  position: absolute;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  animation: ${explode} 1.5s ease-out forwards;
`;

const Firework = ({ x, color, explosionHeight }) => {
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    const particleCount = 100;
    const angleIncrement = (Math.PI * 2) / particleCount;
    const newParticles = [];

    for (let i = 0; i < particleCount; i++) {
      const angle = angleIncrement * i;
      const speed = 5 + Math.random() * 5;
      newParticles.push({
        x: Math.cos(angle) * speed,
        y: Math.sin(angle) * speed,
        color: color,
        size: 5 + Math.random() * 5,
        delay: Math.random() * 0.3
      });
    }

    setParticles(newParticles);
  }, [color]);

  return (
    <>
      <FireworkShell 
        style={{ 
          left: x, 
          bottom: 0, 
          '--final-y': `calc(-${explosionHeight}vh + 50px)` 
        }} 
      />
      {particles.map((particle, index) => (
        <FireworkParticle
          key={index}
          style={{
            left: x,
            bottom: `${explosionHeight}vh`,
            backgroundColor: particle.color,
            boxShadow: `0 0 ${particle.size * 2}px ${particle.size}px ${particle.color}`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            transform: `translate(${particle.x * 15}px, ${particle.y * 15}px)`,
            animationDelay: `1s`
          }}
        />
      ))}
    </>
  );
};

const FireworksDisplay = () => {
  const [fireworks, setFireworks] = useState([]);

  useEffect(() => {
    const interval = setInterval(() => {
      setFireworks(prev => [
        ...prev,
        {
          id: Date.now(),
          x: Math.random() * window.innerWidth,
          color: `hsl(${Math.random() * 360}, 100%, 50%)`,
          explosionHeight: 20 + Math.random() * 30 // Random height between 20vh and 50vh
        }
      ]);
    }, 500);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (fireworks.length > 15) {
      const timeout = setTimeout(() => {
        setFireworks(prev => prev.slice(1));
      }, 3000);

      return () => clearTimeout(timeout);
    }
  }, [fireworks]);

  return (
    <>
      {fireworks.map(fw => (
        <Firework key={fw.id} x={fw.x} color={fw.color} explosionHeight={fw.explosionHeight} />
      ))}
    </>
  );
};

export default FireworksDisplay;