import React, { useState, useEffect } from 'react';

export default function MouseSpotlight() {
  const [pos, setPos] = useState({ x: -1000, y: -1000 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
      style={{
        background: `radial-gradient(650px circle at ${pos.x}px ${pos.y}px,
          rgba(59,130,246,0.055) 0%,
          rgba(139,92,246,0.025) 30%,
          transparent 70%)`,
        transition: 'background 0.15s ease',
      }}
    />
  );
}
