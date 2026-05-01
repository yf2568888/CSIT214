import { useMemo } from "react";
import { styles } from "./styles";

const COUNT = 18;

interface Particle {
  size: number;
  left: number;
  delay: number;
  duration: number;
  opacity: number;
}

export default function Particles() {
  const particles = useMemo<Particle[]>(
    () =>
      Array.from({ length: COUNT }, () => ({
        size: Math.random() * 6 + 3,
        left: Math.random() * 100,
        delay: Math.random() * 8,
        duration: Math.random() * 10 + 12,
        opacity: Math.random() * 0.25 + 0.08,
      })),
    [],
  );

  return (
    <div style={styles.particleContainer}>
      {particles.map((p, i) => (
        <div
          key={i}
          style={{
            ...styles.particle,
            width: p.size,
            height: p.size,
            left: `${p.left}%`,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
            opacity: p.opacity,
          }}
        />
      ))}
    </div>
  );
}
