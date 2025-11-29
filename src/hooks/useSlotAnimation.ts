import { useSpring, useSpringValue, animated } from '@react-spring/web';
import { useState, useCallback } from 'react';

/**
 * Custom hook for smooth slot machine reel animations
 * Uses React Spring for physics-based motion
 */
export const useSlotAnimation = () => {
    const [isSpinning, setIsSpinning] = useState(false);

    // Spring value for Y position (vertical spin)
    const y = useSpringValue(0, {
        config: {
            tension: 170,
            friction: 26,
            mass: 1,
        }
    });

    // Spring for scale (bounce effect on stop)
    const scale = useSpringValue(1, {
        config: {
            tension: 300,
            friction: 10,
        }
    });

    /**
     * Trigger spin animation
     * @param duration - Duration in milliseconds
     * @param onComplete - Callback when animation completes
     */
    const triggerSpin = useCallback((duration: number = 2000, onComplete?: () => void) => {
        setIsSpinning(true);

        // Spin: rapid Y movement
        y.start({
            from: 0,
            to: -3000,
            config: {
                duration: duration * 0.8,
            },
        });

        // After spin, snap back with bounce
        setTimeout(() => {
            y.start({
                to: 0,
                config: {
                    tension: 200,
                    friction: 20,
                },
                onRest: () => {
                    // Bounce effect on land
                    scale.start({
                        from: 0.9,
                        to: 1,
                        config: {
                            tension: 300,
                            friction: 10,
                        },
                        onRest: () => {
                            setIsSpinning(false);
                            if (onComplete) onComplete();
                        }
                    });
                }
            });
        }, duration * 0.8);
    }, [y, scale]);

    return {
        isSpinning,
        triggerSpin,
        animatedStyle: {
            transform: y.to(val => `translateY(${val}px)`),
            scale: scale,
        },
        animated, // Export animated component
    };
};

/**
 * Hook for win celebration animations
 */
export const useWinAnimation = () => {
    const [props, api] = useSpring(() => ({
        from: {
            scale: 0,
            rotate: -180,
            opacity: 0,
        },
    }));

    const triggerWin = useCallback(() => {
        api.start({
            to: {
                scale: 1,
                rotate: 0,
                opacity: 1,
            },
            config: {
                tension: 200,
                friction: 20,
            }
        });
    }, [api]);

    const hideWin = useCallback(() => {
        api.start({
            to: {
                scale: 0,
                opacity: 0,
            },
            config: {
                duration: 300,
            }
        });
    }, [api]);

    return {
        props,
        triggerWin,
        hideWin,
        animated,
    };
};

/**
 * Hook for coin explosion particles
 */
export const useCoinExplosion = (count: number = 20) => {
    const [springs, api] = useSpring(() => ({
        from: { scale: 0, opacity: 1 },
    }));

    const explode = useCallback(() => {
        const particles = Array(count).fill(0).map((_, i) => ({
            delay: i * 50,
            to: {
                scale: 1.5,
                opacity: 0,
                x: Math.random() * 200 - 100,
                y: Math.random() * -200 - 50,
            },
            config: {
                tension: 280,
                friction: 60,
            }
        }));

        return particles;
    }, [count]);

    return {
        springs,
        explode,
        animated,
    };
};
