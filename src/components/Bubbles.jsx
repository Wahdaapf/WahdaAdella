import { useMemo } from "react";

const Bubbles = () => {
  const bubbles = useMemo(
    () =>
      Array.from({ length: 15 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: 4 + Math.random() * 12,
        delay: Math.random() * 10,
        duration: 6 + Math.random() * 8,
        opacity: 0.1 + Math.random() * 0.3,
      })),
    []
  );

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {bubbles.map((b) => (
        <div
          key={b.id}
          className="absolute rounded-full border border-coral/20"
          style={{
            left: `${b.left}%`,
            width: b.size,
            height: b.size,
            opacity: b.opacity,
            background: `radial-gradient(circle at 30% 30%, hsl(345 65% 65% / 0.3), transparent)`,
            animation: `bubble ${b.duration}s ease-in ${b.delay}s infinite`,
          }}
        />
      ))}
    </div>
  );
};

export default Bubbles;
