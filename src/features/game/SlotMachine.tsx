import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGameStore } from '../../store/gameStore';
import { soundManager } from '../../utils/SoundManager';
import styles from './SlotMachine.module.css';

// Import YOUR custom 3D assets
import coinImg from '../../assets/symbols/coin_new.png';
import briefcaseImg from '../../assets/symbols/briefcase_new.png';
import vecyLogoImg from '../../assets/symbols/vecy_logo_new.png';
import houseImg from '../../assets/symbols/casa.campo.png';
import localImg from '../../assets/symbols/local.png';
import sofaImg from '../../assets/symbols/sofa.png';
import keyImg from '../../assets/symbols/key.png';
import laptopImg from '../../assets/symbols/laptop.png';
import moneyBagImg from '../../assets/symbols/money_bag.png';

// Define symbols with YOUR custom assets and probabilities
const SYMBOLS = [
    { id: 'vecy', label: 'JACKPOT', image: vecyLogoImg, value: 5000, weight: 5 },
    { id: 'money_bag', label: 'Gran Premio', image: moneyBagImg, value: 1000, weight: 8 },
    { id: 'coin', label: 'Comisión', image: coinImg, value: 100, weight: 30 },
    { id: 'house', label: 'Casa Campo', image: houseImg, value: 0, weight: 12 },
    { id: 'local', label: 'Local', image: localImg, value: 0, weight: 12 },
    { id: 'sofa', label: 'Muebles', image: sofaImg, value: 0, weight: 13 },
    { id: 'key', label: 'Llaves', image: keyImg, value: 0, weight: 10 },
    { id: 'briefcase', label: 'Negocio', image: briefcaseImg, value: 500, weight: 10 },
    { id: 'energy', label: 'Trabajo', image: laptopImg, value: 10, weight: 10 },
];

const REEL_COUNT = 3;
const SPIN_DURATION = 2000; // ms

export const SlotMachine: React.FC = () => {
    const [reels, setReels] = useState<string[]>(['vecy', 'vecy', 'vecy']);
    const [isSpinning, setIsSpinning] = useState(false);
    const [winData, setWinData] = useState<{ type: string; amount: number } | null>(null);

    const { addCoins, removeEnergy, addShield, addEnergy, energy, setBonusMode, bonusMode } = useGameStore();

    // Confetti state
    const [showConfetti, setShowConfetti] = useState(false);

    const spin = () => {
        if (energy <= 0 || isSpinning || bonusMode) return;

        setIsSpinning(true);
        setWinData(null);
        setShowConfetti(false);
        removeEnergy(1);

        // CASINO SOUND: "chuk chuk chuk" mechanical reel sound
        const soundInterval = setInterval(() => {
            soundManager.playSpin();
        }, 150);

        // Determine outcome based on weights
        const newReels = Array(REEL_COUNT).fill(null).map(() => {
            const rand = Math.random() * 100;
            let sum = 0;
            for (const sym of SYMBOLS) {
                sum += sym.weight;
                if (rand <= sum) return sym.id;
            }
            return SYMBOLS[1].id;
        });

        setTimeout(() => {
            clearInterval(soundInterval);
            soundManager.playSpin();
            setReels(newReels);
            setIsSpinning(false);
            checkWin(newReels);
        }, SPIN_DURATION);
    };

    const checkWin = (result: string[]) => {
        const allMatch = result.every(val => val === result[0]);

        if (allMatch) {
            const symbol = SYMBOLS.find(s => s.id === result[0]);
            if (!symbol) return;

            soundManager.playWin();

            if (['vecy', 'money_bag', 'briefcase'].includes(symbol.id)) {
                setShowConfetti(true);
            }

            if (symbol.id === 'vecy') {
                // Trigger Vecy Wheel Bonus
                setBonusMode('vecy');
            } else if (symbol.id === 'money_bag') {
                const reward = symbol.value * 2;
                addCoins(reward);
                setWinData({ type: 'BOLSA DE DINERO!', amount: reward });
            } else if (symbol.id === 'coin') {
                const reward = symbol.value * 10;
                addCoins(reward);
                setWinData({ type: 'BIG WIN', amount: reward });
            } else if (symbol.id === 'briefcase') {
                setBonusMode('briefcase');
            } else if (symbol.id === 'key') {
                addShield();
                setWinData({ type: 'LLAVES (ESCUDO)', amount: 0 });
            } else if (symbol.id === 'energy') {
                addEnergy(10);
                setWinData({ type: 'RECARGA', amount: 0 });
            } else {
                setWinData({ type: symbol.label.toUpperCase(), amount: 0 });
            }
        } else {
            const coinCount = result.filter(r => r === 'coin').length;
            if (coinCount > 0) {
                const reward = coinCount * 50;
                addCoins(reward);
                soundManager.playCoin();
            }
        }
    };

    return (
        <div className={styles.container}>
            <motion.div
                className={styles.machine}
                animate={isSpinning ? { x: [-2, 2, -2, 2, 0] } : {}}
                transition={{ duration: 0.2, repeat: isSpinning ? Infinity : 0 }}
            >
                {/* Confetti Explosion */}
                {showConfetti && (
                    <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 50, overflow: 'hidden' }}>
                        {[...Array(20)].map((_, i) => (
                            <motion.div
                                key={i}
                                initial={{ y: 0, x: "50%", opacity: 1, scale: 0 }}
                                animate={{
                                    y: [-50, -200, 400],
                                    x: ["50%", `${Math.random() * 100}%`],
                                    rotate: [0, 360],
                                    opacity: [1, 1, 0],
                                    scale: [0, 1.5, 1]
                                }}
                                transition={{ duration: 2, ease: "easeOut", delay: i * 0.05 }}
                                style={{
                                    position: 'absolute',
                                    width: '10px',
                                    height: '10px',
                                    background: ['#f1c40f', '#e74c3c', '#39ff14', '#b026ff'][Math.floor(Math.random() * 4)],
                                    borderRadius: '50%',
                                    left: 0
                                }}
                            />
                        ))}
                    </div>
                )}

                <div className={styles.reelsContainer}>
                    {reels.map((symbolId, i) => {
                        const symbol = SYMBOLS.find(s => s.id === symbolId);
                        return (
                            <div key={i} className={styles.reel}>
                                <motion.div
                                    animate={isSpinning ? { y: [0, -1000, 0] } : { y: 0 }}
                                    transition={isSpinning ? { duration: 0.2, repeat: Infinity, ease: "linear" } : { type: "spring", stiffness: 200, damping: 20 }}
                                    className={styles.symbolWrapper}
                                >
                                    <div className={styles.symbolCard}>
                                        <img src={symbol?.image} alt={symbol?.label} className={styles.symbolImage} />
                                    </div>
                                </motion.div>
                            </div>
                        );
                    })}
                </div>

                <div className={styles.controls}>
                    <button
                        className={styles.spinButton}
                        onClick={spin}
                        disabled={isSpinning || energy <= 0 || bonusMode !== null}
                    >
                        {isSpinning ? '...' : 'GIRAR'}
                        <span className={styles.cost}>-1 ⚡</span>
                    </button>
                </div>

                {/* DEBUG CONTROLS - REMOVE IN PRODUCTION */}
                <div style={{ position: 'absolute', top: 10, left: 10, zIndex: 100, display: 'flex', gap: '5px' }}>
                    <button onClick={() => setBonusMode('briefcase')} style={{ fontSize: '10px', padding: '2px', background: 'red', color: 'white' }}>Test Briefcase</button>
                    <button onClick={() => setBonusMode('vecy')} style={{ fontSize: '10px', padding: '2px', background: 'blue', color: 'white' }}>Test Wheel</button>
                </div>

                <AnimatePresence>
                    {winData && (
                        <motion.div
                            initial={{ scale: 0, rotate: -180 }}
                            animate={{ scale: 1, rotate: 0 }}
                            exit={{ scale: 0 }}
                            className={styles.winModal}
                        >
                            <h2>{winData.type}</h2>
                            {winData.amount > 0 && <p>+${winData.amount}</p>}
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.div>
        </div>
    );
};
