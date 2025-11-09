import React, { useRef, useEffect } from 'react';
import type { Theme } from '../App';

interface AnimatedBackgroundProps {
  theme: Theme;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
}

const AnimatedBackground: React.FC<AnimatedBackgroundProps> = ({ theme }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    const particles: Particle[] = [];
    const particleCount = 100;

    const particleColorsDark = [
      'rgba(139, 92, 246, 0.7)',  // brand-purple
      'rgba(236, 72, 153, 0.7)',  // brand-pink
      'rgba(255, 255, 255, 0.5)'
    ];
    const particleColorsLight = [
        'rgba(139, 92, 246, 0.6)',
        'rgba(236, 72, 153, 0.6)',
        'rgba(107, 114, 128, 0.4)'
    ];
    const colors = theme === 'dark' ? particleColorsDark : particleColorsLight;
    
    const resizeCanvas = () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    };

    const createParticle = (): Particle => {
        return {
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            vx: (Math.random() - 0.5) * 0.3,
            vy: (Math.random() - 0.5) * 0.3,
            radius: Math.random() * 2 + 1.5, // radius from 1.5 to 3.5
            color: colors[Math.floor(Math.random() * colors.length)],
        };
    };

    const init = () => {
        resizeCanvas();
        particles.length = 0; // Clear existing particles
        for (let i = 0; i < particleCount; i++) {
            particles.push(createParticle());
        }
    };
    
    init();
    window.addEventListener('resize', init);

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 8;
        
        ctx.fill();
      });
      
      ctx.shadowBlur = 0;

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', init);
    };
  }, [theme]);

  return (
    <div className="fixed inset-0 -z-10 h-full w-full overflow-hidden bg-background dark:bg-background-dark">
      {/* Dark mode gradient */}
      <div className="absolute inset-0 hidden dark:block bg-gradient-to-br from-background-dark to-[#1a1529]"></div>
      
      {/* Canvas for particles */}
      <canvas ref={canvasRef} className="absolute inset-0"></canvas>

      {/* Vignette effect */}
      <div 
        className="absolute inset-0 bg-transparent [mask-image:radial-gradient(ellipse_at_center,transparent_30%,black)]"
      ></div>
    </div>
  );
};

export default AnimatedBackground;
