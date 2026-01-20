import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const WaveHero = ({ theme }) => {
    const canvasRef = useRef(null);
    const containerRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        let animationFrameId;
        let width, height;

        // Get colors from CSS variables
        const styles = getComputedStyle(document.documentElement);
        const wine = styles.getPropertyValue('--color-wine').trim() || '#8C3D1E';
        const caramel = styles.getPropertyValue('--color-caramel').trim() || '#9E6C38';
        const olive = styles.getPropertyValue('--color-olive').trim() || '#BDB597';

        // Wave parameters
        const waves = [
            { y: 0, length: 0.005, amplitude: 60, speed: 0.008, color: caramel + '44' },
            { y: 0, length: 0.004, amplitude: 100, speed: 0.006, color: olive + '33' },
            { y: 0, length: 0.003, amplitude: 140, speed: 0.004, color: wine + '22' },
        ];

        let increment = 0;

        const resize = () => {
            width = window.innerWidth;
            height = window.innerHeight;
            canvas.width = width;
            canvas.height = height;

            // Positioning waves for a "fabric flow" look
            waves.forEach(wave => {
                wave.y = height * 0.6;
            });
        };

        let mouse = { x: -1000, y: -1000 };

        const handleMouseMove = (e) => {
            const rect = canvas.getBoundingClientRect();
            mouse.x = e.clientX - rect.left;
            mouse.y = e.clientY - rect.top;
        };

        const draw = () => {
            ctx.clearRect(0, 0, width, height);
            increment += 0.01;

            waves.forEach((wave, i) => {
                ctx.beginPath();
                ctx.moveTo(0, wave.y);

                for (let i = 0; i < width; i++) {
                    // Base wave calculation
                    let yOffset = Math.sin(i * wave.length + increment * (i % 2 === 0 ? 1 : -1) + wave.speed * 100) * wave.amplitude * Math.sin(increment * 0.5);

                    // Mouse interaction (soft distortion)
                    const dist = Math.abs(i - mouse.x);
                    if (dist < 300) {
                        const power = (300 - dist) / 300;
                        yOffset += Math.sin(i * 0.03 + increment * 3) * 30 * power;
                    }

                    ctx.lineTo(i, wave.y + yOffset);
                }

                ctx.strokeStyle = wave.color;

                // Solid fill with some transparency
                ctx.fillStyle = wave.color;
                ctx.lineTo(width, height);
                ctx.lineTo(0, height);
                ctx.closePath();
                ctx.fill();
            });

            animationFrameId = requestAnimationFrame(draw);
        };

        window.addEventListener('resize', resize);
        window.addEventListener('mousemove', handleMouseMove);
        resize();
        draw();

        // Text Animation - wave reveal
        const tl = gsap.timeline({ delay: 0.5 });
        tl.fromTo('.hero-label',
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 1, ease: 'power3.out' }
        )
            .fromTo('.hero-title span',
                { y: '100%', opacity: 0 },
                { y: '0%', opacity: 1, duration: 1.5, stagger: 0.1, ease: 'power4.out' },
                '-=0.5'
            )
            .fromTo('.hero-subtitle',
                { opacity: 0, y: 20 },
                { opacity: 1, y: 0, duration: 1, ease: 'power3.out' },
                '-=1'
            );

        return () => {
            window.removeEventListener('resize', resize);
            window.removeEventListener('mousemove', handleMouseMove);
            cancelAnimationFrame(animationFrameId);
        };
    }, [theme]);

    return (
        <div ref={containerRef} className="grid-bg" style={{ position: 'relative', height: '100vh', width: '100%', overflow: 'hidden', backgroundColor: 'var(--color-bg)' }}>
            {/* Corner Coordinates for Architectural feel */}
            <div className="coord-left" style={{ position: 'absolute', bottom: '100px', left: '40px', fontSize: '0.6rem', color: 'var(--color-gold)', opacity: 0.3, letterSpacing: '2px' }}>[ 45.4642° N, 9.1900° E ]</div>
            <div className="coord-right" style={{ position: 'absolute', top: '40px', right: '40px', fontSize: '0.6rem', color: 'var(--color-gold)', opacity: 0.3, letterSpacing: '2px' }}>SPEC_V.01</div>

            <canvas ref={canvasRef} style={{ position: 'absolute', top: 0, left: 0 }} />

            <div style={{
                position: 'absolute',
                top: '55%', /* Increased from 40% to avoid navbar */
                left: '50%',
                transform: 'translate(-50%, -50%)',
                textAlign: 'center',
                zIndex: 10,
                width: '94%',
                pointerEvents: 'none'
            }}>
                <span className="hero-label" style={{
                    display: 'block',
                    fontSize: '0.8rem',
                    letterSpacing: '8px',
                    textTransform: 'uppercase',
                    marginBottom: '1.5rem',
                    color: 'var(--color-gold)',
                    opacity: 0,
                    fontWeight: '300'
                }}>
                    Architecture & Interiors
                </span>

                <h1 className="hero-title" style={{
                    fontSize: 'clamp(3rem, 12vw, 9rem)',
                    lineHeight: '0.85',
                    fontFamily: "'Playfair Display', serif",
                    fontWeight: '800',
                    color: 'var(--color-gold)',
                    marginBottom: '2rem',
                    overflow: 'hidden',
                    letterSpacing: '-0.03em'
                }}>
                    <span style={{ display: 'inline-block' }}>UMANG</span> <br />
                    <span style={{ display: 'inline-block', fontStyle: 'italic', fontWeight: '400' }}>ATELIER</span>
                </h1>

                <p className="hero-subtitle" style={{
                    fontSize: 'clamp(0.9rem, 2vw, 1.1rem)',
                    color: 'var(--color-text-dim)',
                    maxWidth: '600px',
                    margin: '0 auto',
                    lineHeight: '1.8',
                    opacity: 0,
                    letterSpacing: '1px'
                }}>
                    A MILAN-BASED DESIGN COLLECTIVE DEDICATED TO THE <br />
                    SYMPHONY OF SPACE, LIGHT, AND ORGANIC SILHOUETTES.
                </p>
            </div>

            <div className="scroll-indicator" style={{
                position: 'absolute',
                bottom: '40px',
                left: '50%',
                transform: 'translateX(-50%)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '10px'
            }}>
                <div style={{ width: '1px', height: '60px', background: 'linear-gradient(to bottom, transparent, var(--color-gold))', opacity: 0.5 }} />
                <span style={{ fontSize: '0.6rem', color: 'var(--color-gold)', textTransform: 'uppercase', letterSpacing: '2px', opacity: 0.5 }}>Discover</span>
            </div>
        </div>
    );
};

export default WaveHero;
