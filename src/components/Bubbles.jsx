import { useMemo } from "react";

const Bubbles = () => {
  const bubbles = useMemo(
    () =>
      Array.from({ length: 25 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: 2 + Math.random() * 10,
        delay: Math.random() * 15,
        duration: 10 + Math.random() * 20,
        opacity: 0.05 + Math.random() * 0.15,
      })),
    []
  );

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-[2]">
      {bubbles.map((b) => (
        <div
          key={b.id}
          className="absolute rounded-full border border-white/20 blur-[1px] animate-bubble"
          style={{
            left: `${b.left}%`,
            width: b.size,
            height: b.size,
            opacity: b.opacity,
            background: `radial-gradient(circle at 30% 30%, rgba(255,255,255,0.4), transparent)`,
            "--duration": `${b.duration}s`,
            "--delay": `-${b.delay}s`,
          }}
        />
      ))}
    </div>
  );
};

export default Bubbles;
