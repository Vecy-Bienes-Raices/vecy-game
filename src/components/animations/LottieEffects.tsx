import Lottie from 'lottie-react';
import React from 'react';

/**
 * Coin Explosion Animation Component
 * Uses Lottie for professional JSON-based animation
 */
interface CoinExplosionProps {
    show: boolean;
    onComplete?: () => void;
}

// Inline Lottie animation data (coin explosion)
// In production, load from .json file
const coinExplosionData = {
    v: "5.7.4",
    fr: 60,
    ip: 0,
    op: 60,
    w: 500,
    h: 500,
    nm: "Coin Explosion",
    ddd: 0,
    assets: [],
    layers: [
        {
            ddd: 0,
            ind: 1,
            ty: 4,
            nm: "Coin",
            sr: 1,
            ks: {
                o: { a: 0, k: 100 },
                r: {
                    a: 1,
                    k: [
                        { t: 0, s: [0] },
                        { t: 60, s: [360] }
                    ]
                },
                p: {
                    a: 1,
                    k: [
                        { t: 0, s: [250, 250, 0] },
                        { t: 30, s: [250, 100, 0] },
                        { t: 60, s: [250, 400, 0] }
                    ]
                },
                a: { a: 0, k: [0, 0, 0] },
                s: {
                    a: 1,
                    k: [
                        { t: 0, s: [0, 0, 100] },
                        { t: 20, s: [150, 150, 100] },
                        { t: 60, s: [50, 50, 100] }
                    ]
                }
            },
            ao: 0,
            shapes: [
                {
                    ty: "gr",
                    it: [
                        {
                            ty: "el",
                            p: { a: 0, k: [0, 0] },
                            s: { a: 0, k: [50, 50] }
                        },
                        {
                            ty: "fl",
                            c: { a: 0, k: [1, 0.84, 0, 1] }, // Gold
                            o: { a: 0, k: 100 }
                        }
                    ],
                    nm: "Coin Shape"
                }
            ],
            ip: 0,
            op: 60,
            st: 0
        }
    ]
};

export const CoinExplosion: React.FC<CoinExplosionProps> = ({ show, onComplete }) => {
    if (!show) return null;

    return (
        <div style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '500px',
            height: '500px',
            pointerEvents: 'none',
            zIndex: 1000,
        }}>
            <Lottie
                animationData={coinExplosionData}
                loop={false}
                autoplay={true}
                onComplete={onComplete}
                style={{ width: '100%', height: '100%' }}
            />
        </div>
    );
};

/**
 * Confetti Burst Component
 */
interface ConfettiBurstProps {
    show: boolean;
    colors?: string[];
}

export const ConfettiBurst: React.FC<ConfettiBurstProps> = ({
    show,
    colors = ['#FFD700', '#FF6B6B', '#4ECDC4', '#45B7D1']
}) => {
    if (!show) return null;

    return (
        <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100vw',
            height: '100vh',
            pointerEvents: 'none',
            zIndex: 999,
        }}>
            {Array.from({ length: 50 }).map((_, i) => (
                <div
                    key={i}
                    style={{
                        position: 'absolute',
                        left: `${Math.random() * 100}%`,
                        top: '-10px',
                        width: '10px',
                        height: '10px',
                        background: colors[Math.floor(Math.random() * colors.length)],
                        borderRadius: Math.random() > 0.5 ? '50%' : '0',
                        animation: `confettiFall ${2 + Math.random() * 2}s linear forwards`,
                        animationDelay: `${Math.random() * 0.5}s`,
                    }}
                />
            ))}
        </div>
    );
};

// Add CSS animation for confetti
if (typeof document !== 'undefined') {
    const style = document.createElement('style');
    style.textContent = `
    @keyframes confettiFall {
      to {
        transform: translateY(100vh) rotate(${Math.random() * 720}deg);
        opacity: 0;
      }
    }
  `;
    document.head.appendChild(style);
}
