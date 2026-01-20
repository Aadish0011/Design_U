import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const CustomCursor = () => {
    const cursorRef = useRef(null);
    const followerRef = useRef(null);

    useEffect(() => {
        const cursor = cursorRef.current;
        const follower = followerRef.current;

        const moveCursor = (e) => {
            gsap.to(cursor, {
                x: e.clientX,
                y: e.clientY,
                duration: 0.1,
                ease: 'power2.out'
            });
            gsap.to(follower, {
                x: e.clientX,
                y: e.clientY,
                duration: 0.3,
                ease: 'power2.out',
                delay: 0.05
            });
        };

        window.addEventListener('mousemove', moveCursor);

        // Hover effects
        const handleLinkHover = () => {
            gsap.to(cursor, { scale: 0.5, opacity: 0 });
            gsap.to(follower, {
                scale: 2.5,
                backgroundColor: 'rgba(232, 209, 167, 0.1)',
                borderColor: '#E8D1A7',
                mixBlendMode: 'difference'
            });
        };

        const handleLinkLeave = () => {
            gsap.to(cursor, { scale: 1, opacity: 1 });
            gsap.to(follower, {
                scale: 1,
                backgroundColor: 'transparent',
                borderColor: 'rgba(232, 209, 167, 0.5)',
                mixBlendMode: 'normal'
            });
        };

        const registerHovers = () => {
            const links = document.querySelectorAll('a, button, .work-card');
            links.forEach(link => {
                link.addEventListener('mouseenter', handleLinkHover);
                link.addEventListener('mouseleave', handleLinkLeave);
            });
        };

        registerHovers();

        // Re-register hovers if content changes (e.g. dynamic cards)
        const observer = new MutationObserver(registerHovers);
        observer.observe(document.body, { childList: true, subtree: true });

        return () => {
            window.removeEventListener('mousemove', moveCursor);
            observer.disconnect();
        };
    }, []);

    return (
        <>
            <div
                ref={cursorRef}
                style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    width: '6px',
                    height: '6px',
                    backgroundColor: 'var(--color-gold)',
                    borderRadius: '50%',
                    pointerEvents: 'none',
                    zIndex: 9999,
                    transform: 'translate(-50%, -50%)'
                }}
            />
            <div
                ref={followerRef}
                style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    width: '40px',
                    height: '40px',
                    border: '1px solid var(--color-gold)',
                    opacity: 0.5,
                    borderRadius: '50%',
                    pointerEvents: 'none',
                    zIndex: 9998,
                    transform: 'translate(-50%, -50%)',
                    transition: 'background-color 0.3s ease, border-color 0.3s ease, width 0.3s, height 0.3s'
                }}
            >
                {/* Crosshair lines */}
                <div style={{ position: 'absolute', top: '50%', left: '-5px', width: '50px', height: '1px', backgroundColor: 'var(--color-gold)', opacity: 0.2, transform: 'translateY(-50%)' }} />
                <div style={{ position: 'absolute', left: '50%', top: '-5px', height: '50px', width: '1px', backgroundColor: 'var(--color-gold)', opacity: 0.2, transform: 'translateX(-50%)' }} />
            </div>
        </>
    );
};

export default CustomCursor;
