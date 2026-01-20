import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const WaveSection = ({ children, className, id, color = '#442D1C', waveColor = '#84592B' }) => {
    const sectionRef = useRef(null);
    const waveRef = useRef(null);

    useEffect(() => {
        const el = sectionRef.current;

        // Content Reveal
        gsap.fromTo(el.querySelectorAll('.fade-up'),
            { y: 60, opacity: 0 },
            {
                y: 0,
                opacity: 1,
                duration: 1.2,
                stagger: 0.2,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: el,
                    start: 'top 80%',
                }
            }
        );

        // Precise Wave Morph on scroll
        if (waveRef.current) {
            gsap.to(waveRef.current, {
                attr: { d: "M0,20 C400,100 1000,-40 1440,20 L1440,120 L0,120 Z" },
                scrollTrigger: {
                    trigger: el,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: 2,
                    ease: "power2.inOut"
                }
            })
        }
    }, []);

    return (
        <section id={id} className={`wave-section ${className}`} style={{
            position: 'relative',
            backgroundColor: color,
            minHeight: '100vh',
            padding: 'clamp(60px, 10vw, 120px) 0',
            zIndex: 1
        }}>
            {/* Wave Transition Header */}
            <div style={{
                position: 'absolute',
                top: -100,
                left: 0,
                width: '100%',
                height: '100px',
                overflow: 'hidden',
                lineHeight: 0,
                pointerEvents: 'none'
            }}>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 120" preserveAspectRatio="none" style={{
                    position: 'relative',
                    display: 'block',
                    width: '100%',
                    height: '100%'
                }}>
                    <path
                        ref={waveRef}
                        d="M0,60 C300,-10 900,100 1440,60 L1440,120 L0,120 Z"
                        fill={color}
                    />
                </svg>
            </div>

            <div ref={sectionRef} className="container" style={{
                maxWidth: '1200px',
                margin: '0 auto',
                padding: '0 min(5vw, 40px)',
                position: 'relative',
                zIndex: 10
            }}>
                {children}
            </div>
        </section>
    );
};

export default WaveSection;
