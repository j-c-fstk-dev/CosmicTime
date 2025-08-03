"use client";

import { useEffect, useState, useCallback } from "react";

interface Star {
  id: number;
  x: number;
  y: number;
  size: number;
  intensity: number;
  scrollTrigger: number; // Scroll position where star should glow
  glowDuration: number;
  color: "blue" | "purple" | "white" | "orange";
  twinkleDelay: number;
}

export default function ParticleField() {
  const [stars, setStars] = useState<Star[]>([]);
  const [scrollY, setScrollY] = useState(0);

  // Generate stars with scroll triggers
  useEffect(() => {
    const generateStars = () => {
      const newStars: Star[] = [];
      const colors: ("blue" | "purple" | "white" | "orange")[] = [
      "blue",
      "purple",
      "white",
      "orange"];


      for (let i = 0; i < 120; i++) {
        newStars.push({
          id: i,
          x: Math.random() * 100,
          y: Math.random() * 100,
          size: Math.random() * 3 + 1,
          intensity: Math.random() * 0.8 + 0.2,
          scrollTrigger: Math.random() * 4000, // Trigger at different scroll positions
          glowDuration: Math.random() * 1000 + 500, // Glow duration in ms
          color: colors[Math.floor(Math.random() * colors.length)],
          twinkleDelay: Math.random() * 5
        });
      }
      setStars(newStars);
    };

    generateStars();
  }, []);

  // Handle scroll events
  const handleScroll = useCallback(() => {
    setScrollY(window.scrollY);
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  // Calculate star opacity and glow based on scroll position
  const getStarState = (star: Star) => {
    const scrollDistance = Math.abs(scrollY - star.scrollTrigger);
    const maxDistance = 150; // Distance within which star glows

    if (scrollDistance <= maxDistance) {
      // Star is within glow range - create the "passing by" effect
      const glowIntensity = 1 - scrollDistance / maxDistance;
      const opacity = Math.min(star.intensity * (1 + glowIntensity * 2), 1);
      const isGlowing = glowIntensity > 0.3;
      const scale = 1 + glowIntensity * 0.8;

      return { opacity, isGlowing, scale, glowIntensity };
    }

    // Base twinkle effect when not in glow range
    return {
      opacity: star.intensity * 0.4,
      isGlowing: false,
      scale: 1,
      glowIntensity: 0
    };
  };

  // Get star color classes
  const getStarColorClass = (color: string) => {
    const colorMap = {
      blue: "bg-electric-blue",
      purple: "bg-plasma-purple",
      white: "bg-nasa-white",
      orange: "bg-warning-orange"
    };

    return colorMap[color as keyof typeof colorMap];
  };

  // Get glow color for box-shadow
  const getGlowColor = (color: string) => {
    const glowMap = {
      blue: "#00D4FF",
      purple: "#8A2BE2",
      white: "#FFFFFF",
      orange: "#FF6B35"
    };

    return glowMap[color as keyof typeof glowMap];
  };

  return (
    <div
      className="particles fixed inset-0 pointer-events-none z-10"
      data-oid="bmt5pcj">

      {stars.map((star) => {
        const { opacity, isGlowing, scale, glowIntensity } = getStarState(star);
        const glowColor = getGlowColor(star.color);

        return (
          <div
            key={star.id}
            className={`star absolute rounded-full transition-all duration-500 ease-out ${getStarColorClass(star.color)}`}
            style={{
              left: `${star.x}%`,
              top: `${star.y}%`,
              width: `${star.size}px`,
              height: `${star.size}px`,
              opacity: opacity,
              transform: `scale(${scale})`,
              boxShadow: isGlowing ?
              `0 0 ${star.size * 6 * glowIntensity}px ${glowColor}, 0 0 ${star.size * 12 * glowIntensity}px ${glowColor}40, 0 0 ${star.size * 18 * glowIntensity}px ${glowColor}20` :
              "none",
              filter: isGlowing ?
              `brightness(${1 + glowIntensity * 0.8}) saturate(${1 + glowIntensity * 0.5})` :
              "brightness(1)",
              animationDelay: `${star.twinkleDelay}s`
            }}
            data-oid="w6:spau" />);


      })}

      {/* Additional ambient sparkles that twinkle randomly */}
      <div className="sparkle-layer absolute inset-0" data-oid="zj-xq_j">
        {Array.from({ length: 30 }).map((_, i) =>
        <div
          key={`sparkle-${i}`}
          className="sparkle absolute w-1 h-1 bg-nasa-white rounded-full animate-twinkle"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 6}s`,
            animationDuration: `${2 + Math.random() * 4}s`
          }}
          data-oid="7_d1x9t" />

        )}
      </div>

      {/* Occasional shooting stars */}
      <div className="shooting-stars absolute inset-0" data-oid="ou.q84-">
        {Array.from({ length: 3 }).map((_, i) =>
        <div
          key={`shooting-${i}`}
          className="shooting-star absolute w-2 h-0.5 bg-electric-blue rounded-full opacity-0"
          style={
          {
            left: `${10 + i * 30}%`,
            top: `${20 + i * 25}%`,
            animationDelay: `${i * 8 + 3}s`,
            animationDuration: "3s",
            animationIterationCount: "infinite",
            "--delay": `${i * 8 + 3}s`
          } as React.CSSProperties
          }
          data-oid="-0qi6hp" />

        )}
      </div>
    </div>);

}