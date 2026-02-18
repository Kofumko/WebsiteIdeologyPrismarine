import { useEffect, useRef } from 'react';

interface Particle {
    x: number;
    y: number;
    vx: number;
    vy: number;
    radius: number;
    opacity: number;
    opacityDelta: number;
}

function createParticle(width: number, height: number): Particle {
    const angle = Math.random() * Math.PI * 2;
    const speed = 0.15 + Math.random() * 0.25; // very slow float
    return {
        x: Math.random() * width,
        y: Math.random() * height,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        radius: 1 + Math.random() * 2.5,
        opacity: 0.04 + Math.random() * 0.12,
        opacityDelta: (Math.random() > 0.5 ? 1 : -1) * 0.0004,
    };
}

export default function ParticleBackground() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let animId: number;
        let particles: Particle[] = [];

        const isMobile = () => window.innerWidth < 768;

        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };

        const init = () => {
            resize();
            const count = isMobile() ? 30 : 60;
            particles = Array.from({ length: count }, () =>
                createParticle(canvas.width, canvas.height)
            );
        };

        const draw = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            for (const p of particles) {
                // Pulse opacity gently
                p.opacity += p.opacityDelta;
                if (p.opacity > 0.18 || p.opacity < 0.02) {
                    p.opacityDelta *= -1;
                }

                // Move
                p.x += p.vx;
                p.y += p.vy;

                // Wrap around edges
                if (p.x < -10) p.x = canvas.width + 10;
                if (p.x > canvas.width + 10) p.x = -10;
                if (p.y < -10) p.y = canvas.height + 10;
                if (p.y > canvas.height + 10) p.y = -10;

                // Draw particle with a subtle radial glow
                const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius * 3);
                gradient.addColorStop(0, `rgba(200, 0, 0, ${p.opacity})`);
                gradient.addColorStop(0.5, `rgba(139, 0, 0, ${p.opacity * 0.5})`);
                gradient.addColorStop(1, `rgba(80, 0, 0, 0)`);

                ctx.beginPath();
                ctx.arc(p.x, p.y, p.radius * 3, 0, Math.PI * 2);
                ctx.fillStyle = gradient;
                ctx.fill();
            }

            animId = requestAnimationFrame(draw);
        };

        const handleResize = () => {
            resize();
            // Reposition any out-of-bounds particles
            for (const p of particles) {
                if (p.x > canvas.width) p.x = Math.random() * canvas.width;
                if (p.y > canvas.height) p.y = Math.random() * canvas.height;
            }
        };

        init();
        draw();
        window.addEventListener('resize', handleResize);

        return () => {
            cancelAnimationFrame(animId);
            window.removeEventListener('resize', handleResize);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className="fixed inset-0 z-0 pointer-events-none"
            style={{ mixBlendMode: 'screen' }}
        />
    );
}
