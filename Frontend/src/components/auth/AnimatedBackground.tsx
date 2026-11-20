import { useEffect, useRef } from 'react';

export default function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    // Particules flottantes (étoiles)
    const particles: { x: number; y: number; r: number; dx: number; dy: number; o: number }[] = [];
    for (let i = 0; i < 80; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 2 + 0.5,
        dx: (Math.random() - 0.5) * 0.3,
        dy: (Math.random() - 0.5) * 0.3,
        o: Math.random() * 0.5 + 0.3,
      });
    }

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    let animId: number;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p) => {
        p.x += p.dx;
        p.y += p.dy;
        if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.dy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${p.o})`;
        ctx.fill();
      });

      animId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <>
      {/* Gradient mesh animé */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-slate-950" />
        <div className="absolute -top-1/2 -left-1/2 w-[150%] h-[150%] bg-[radial-gradient(circle_at_30%_40%,rgba(79,70,229,0.25),transparent_50%)] animate-blob" />
        <div className="absolute -bottom-1/2 -right-1/2 w-[150%] h-[150%] bg-[radial-gradient(circle_at_70%_60%,rgba(6,182,212,0.2),transparent_50%)] animate-blob animation-delay-2000" />
        <div className="absolute top-1/4 right-1/4 w-[80%] h-[80%] bg-[radial-gradient(circle_at_50%_50%,rgba(245,158,11,0.1),transparent_60%)] animate-blob animation-delay-4000" />
      </div>

      {/* Particules canvas */}
      <canvas ref={canvasRef} className="fixed inset-0 -z-10 pointer-events-none" />

      {/* Emojis flottants décoratifs */}
      <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden">
        {[
          { emoji: '🧭', x: '10%', y: '20%', size: 'text-6xl', delay: '0s', dur: '8s' },
          { emoji: '🗺️', x: '80%', y: '15%', size: 'text-5xl', delay: '2s', dur: '10s' },
          { emoji: '✈️', x: '15%', y: '70%', size: 'text-4xl', delay: '1s', dur: '12s' },
          { emoji: '🌍', x: '85%', y: '75%', size: 'text-7xl', delay: '3s', dur: '9s' },
          { emoji: '⭐', x: '50%', y: '10%', size: 'text-3xl', delay: '4s', dur: '7s' },
          { emoji: '🌟', x: '70%', y: '85%', size: 'text-3xl', delay: '0.5s', dur: '11s' },
          { emoji: '🏔️', x: '25%', y: '85%', size: 'text-4xl', delay: '2.5s', dur: '13s' },
        ].map((item, i) => (
          <div
            key={i}
            className={`absolute ${item.size} opacity-20 animate-float-random`}
            style={{
              left: item.x,
              top: item.y,
              animationDelay: item.delay,
              animationDuration: item.dur,
            }}
          >
            {item.emoji}
          </div>
        ))}
      </div>
    </>
  );
}