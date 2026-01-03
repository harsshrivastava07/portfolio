import { useMemo } from 'react';

interface FloatingCubesProps {
  count?: number;
}

export const FloatingCubes = ({ count = 30 }: FloatingCubesProps) => {
  const cubes = useMemo(() => 
    Array.from({ length: count }, (_, i) => ({
      id: i,
      size: Math.random() * 14 + 6,
      left: Math.random() * 100,
      delay: Math.random() * 25,
      duration: Math.random() * 20 + 20,
      opacity: Math.random() * 0.25 + 0.08,
    })),
    [count]
  );

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {cubes.map((cube) => (
        <div
          key={cube.id}
          className="absolute bg-foreground/10 border border-foreground/20 rotate-45 animate-cube-float"
          style={{
            width: cube.size,
            height: cube.size,
            left: `${cube.left}%`,
            bottom: '-20px',
            opacity: cube.opacity,
            animationDelay: `${cube.delay}s`,
            animationDuration: `${cube.duration}s`,
          }}
        />
      ))}
    </div>
  );
};
