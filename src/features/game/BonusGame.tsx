import React, { useState } from 'react';
import { motion } from 'framer-motion';
import styles from './BonusGame.module.css';
import briefcaseImg from '../../assets/symbols/briefcase_new.png';
import { soundManager } from '../../utils/SoundManager';

interface BonusGameProps {
    type: 'briefcase' | 'vecy';
    onComplete: (reward: number) => void;
}

export const BonusGame: React.FC<BonusGameProps> = ({ type, onComplete }) => {
    const [selected, setSelected] = useState<number | null>(null);
    const [revealed, setRevealed] = useState(false);
    const [reward, setReward] = useState(0);
    const [wheelRotation, setWheelRotation] = useState(0);

    // Briefcase Negotiation Logic
    const handleBriefcaseClick = (index: number) => {
        if (selected !== null) return;

        setSelected(index);
        soundManager.playUISelect();

        const multipliers = [500, 1000, 2500, 5000];
        const winAmount = multipliers[Math.floor(Math.random() * multipliers.length)];
        setReward(winAmount);

        setTimeout(() => {
            setRevealed(true);
            soundManager.playWin();

            setTimeout(() => {
                onComplete(winAmount);
            }, 2000);
        }, 1000);
    };

    // Vecy Wheel Logic
    const handleSpinWheel = () => {
        if (revealed) return;

        soundManager.playSpin();

        const randomDeg = Math.floor(Math.random() * 360);
        const totalRotation = 1080 + randomDeg;

        setWheelRotation(totalRotation);
        setRevealed(true);

        const segment = Math.floor(((360 - (randomDeg % 360)) % 360) / 45);
        const prizes = [10000, 500, 5000, 1000, 25000, 2000, 50000, 100];
        const winAmount = prizes[segment];
        setReward(winAmount);

        setTimeout(() => {
            soundManager.playWin();
            setTimeout(() => {
                onComplete(winAmount);
            }, 3000);
        }, 4000);
    };

    return (
        <motion.div
            className={styles.overlay}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
        >
            <div className={styles.container}>
                {type === 'briefcase' && (
                    <>
                        <h2 className={styles.title}>¡NEGOCIACIÓN!</h2>
                        <p className={styles.subtitle}>Elige un maletín para cerrar el trato</p>

                        <div className={styles.grid}>
                            {[0, 1, 2].map((i) => (
                                <motion.div
                                    key={i}
                                    className={`${styles.card} ${selected === i ? styles.selected : ''}`}
                                    onClick={() => handleBriefcaseClick(i)}
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    <img src={briefcaseImg} alt="Maletín" className={styles.image} />
                                    {revealed && selected === i && (
                                        <motion.div
                                            className={styles.reward}
                                            initial={{ scale: 0 }}
                                            animate={{ scale: 1 }}
                                        >
                                            +${reward}
                                        </motion.div>
                                    )}
                                </motion.div>
                            ))}
                        </div>
                    </>
                )}

                {type === 'vecy' && (
                    <div className={styles.wheelContainer}>
                        <h2 className={styles.title}>RULETA VECY</h2>
                        <p className={styles.subtitle}>¡Gira para ganar el Jackpot!</p>

                        <div className={styles.wheelWrapper}>
                            <div className={styles.pointer}>▼</div>
                            <div
                                className={styles.wheel}
                                style={{ transform: `rotate(${wheelRotation}deg)` }}
                            >
                                {[10000, 500, 5000, 1000, 25000, 2000, 50000, 100].map((val, i) => (
                                    <div
                                        key={i}
                                        style={{
                                            position: 'absolute',
                                            top: '50%',
                                            left: '50%',
                                            transform: `rotate(${i * 45 + 22.5}deg) translate(140px) rotate(90deg)`,
                                            transformOrigin: '0 0',
                                            color: '#fff',
                                            fontWeight: 'bold',
                                            fontSize: '1.2rem',
                                            textShadow: '0 2px 4px rgba(0,0,0,0.8)',
                                            zIndex: 2
                                        }}
                                    >
                                        ${val}
                                    </div>
                                ))}
                            </div>
                        </div>

                        <button
                            className={styles.spinButton}
                            onClick={handleSpinWheel}
                            disabled={revealed}
                        >
                            {revealed ? `¡GANASTE $${reward}!` : 'GIRAR RULETA'}
                        </button>
                    </div>
                )}
            </div>
        </motion.div>
    );
};
