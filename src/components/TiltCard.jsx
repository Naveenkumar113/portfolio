import React, { useState, useRef } from 'react';

/**
 * High-Craft 3D Perspective Tilt Card with Dynamic Spotlight Glare
 */
export default function TiltCard({
  children,
  className = '',
  glareColor = 'rgba(246, 87, 10, 0.15)',
  intensity = 10,
  onClick,
}) {
  const cardRef = useRef(null);
  const [style, setStyle] = useState({});
  const [glareStyle, setGlareStyle] = useState({ opacity: 0 });

  const handleMouseMove = (e) => {
    if (!cardRef.current || window.innerWidth < 768) return;

    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -intensity;
    const rotateY = ((x - centerX) / centerX) * intensity;

    setStyle({
      transform: `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.01, 1.01, 1.01)`,
      transition: 'transform 0.1s ease-out',
    });

    setGlareStyle({
      opacity: 1,
      background: `radial-gradient(circle at ${(x / rect.width) * 100}% ${(y / rect.height) * 100}%, ${glareColor}, transparent 65%)`,
      transition: 'opacity 0.2s ease-out',
    });
  };

  const handleMouseLeave = () => {
    setStyle({
      transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
      transition: 'transform 0.4s cubic-bezier(0.23, 1, 0.32, 1)',
    });
    setGlareStyle({
      opacity: 0,
      transition: 'opacity 0.4s ease-out',
    });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      style={style}
      className={`relative rounded-2xl bg-[#0A0A0A] border border-[#1E1E22] overflow-hidden transition-colors duration-300 hover:border-[#f6570a]/40 ${className}`}
    >
      {/* Dynamic Specular Glare overlay */}
      <div
        className="pointer-events-none absolute inset-0 z-20 rounded-2xl"
        style={glareStyle}
      />
      {/* Content */}
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
