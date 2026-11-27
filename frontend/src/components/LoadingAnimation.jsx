import React from 'react';
import './LoadingAnimation.css';

/**
 * Senior-Friendly Grand MAPA 3D Cube Loading Animation
 * Uses the approved animated GIF: Hand_rotating_cube_291e4bf2.gif
 */
const LoadingAnimation = ({ message = 'Loading, please wait a moment...' }) => {
  return (
    <div className="grandmapa-loading-box fade-in" role="status" aria-live="polite">
      <div className="loading-cube-frame">
        <img
          src="/assets/loading/Hand_rotating_cube_291e4bf2.gif"
          alt="Grand MAPA Loading Cube"
          className="loading-cube-gif"
        />
      </div>
      <p className="loading-text">{message}</p>
    </div>
  );
};

export default LoadingAnimation;
