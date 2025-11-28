import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Coins, Briefcase, Hammer, PiggyBank, Shield, Zap } from 'lucide-react';
import { useGameStore } from '../../store/gameStore';
import { soundManager } from '../../utils/SoundManager';
import { Card } from '../../components/ui/Card';
import styles from './SlotMachine.module.css';

// Game Symbols
const SYMBOLS = [
    { id: 'coin', icon: Coins, color: '#FFD700', reward: 1000 },
    { id: 'bag', icon: Briefcase, color: '#2ecc71', reward: 5000 },
    { id: 'hammer', icon: Hammer, color: '#e74c3c', action: 'attack' },
    { id: 'pig', icon: PiggyBank, color: '#e67e22', action: 'raid' },
    { id: 'shield', icon: Shield, color: '#3498db', action: 'shield' },
    { id: 'energy', icon: Zap, color: '#f1c40f', action: 'energy' },
];

export const SlotMachine: React.FC = () => {
    const [reels, setReels] = useState([SYMBOLS[0], SYMBOLS[0], SYMBOLS[0]]);
    const [isSpinning, setIsSpinning] = useState(false);
    const [message, setMessage] = useState('');

    const { energy, useEnergy, addCoins, addShield, addEnergy } = useGameStore();

    const spin = async () => {
        if (isSpinning || energy < 1) return;

        if (!useEnergy(1)) {
            setMessage("¡Sin energía! Compra un café.");
            return;
        }

        soundManager.playSpin();
        setIsSpinning(true);
        setMessage('');

        // Simulate spin duration
        const spinDuration = 2000;
        const interval = setInterval(() => {
            setReels([
                SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)],
                SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)],
                SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)],
            ]);
        }, 100);

        setTimeout(() => {
            clearInterval(interval);
            finalizeSpin();
        }, spinDuration);
    };

    const finalizeSpin = () => {
        // Determine final outcome
        const finalReels = [
            SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)],
            SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)],
            SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)],
        ];

        setReels(finalReels);
        setIsSpinning(false);
        checkWin(finalReels);
    };

    const checkWin = (result: typeof SYMBOLS) => {
        const first = result[0];
        const isWin = result.every(s => s.id === first.id);

        if (isWin) {
            soundManager.playWin();
            if (first.reward) {
                addCoins(first.reward);
                setMessage(`¡GANASTE $${first.reward}!`);
            } else if (first.action === 'shield') {
                addShield();
                setMessage("¡ESCUDO OBTENIDO!");
            } else if (first.action === 'energy') {
                addEnergy(10);
                setMessage("¡ENERGÍA RECARGADA!");
            } else {
                setMessage(`¡EVENTO: ${first.id.toUpperCase()}!`);
            }
        } else {
            setMessage("Sigue intentando...");
        }
    };

    return (
        <div className={styles.container}>
            <Card className={styles.machine}>
                <div className={styles.reels}>
                    {reels.map((symbol, index) => (
                        <div key={index} className={styles.reel}>
                            <motion.div
                                animate={isSpinning ? {
                                    y: [0, -100, 0],
                                    filter: "blur(4px)"
                                } : {
                                    y: 0,
                                    filter: "blur(0px)"
                                }}
                                transition={{ duration: 0.1, repeat: isSpinning ? Infinity : 0 }}
                            >
                                <symbol.icon size={64} color={symbol.color} strokeWidth={2.5} />
                            </motion.div>
                        </div>
                    ))}
                </div>

                <div className={styles.controls}>
                    <div className={styles.status}>
                        <span>⚡ {energy}/50</span>
                    </div>
                    <button
                        onClick={spin}
                        disabled={isSpinning || energy < 1}
                        className={styles.spinButton}
                    >
                        {isSpinning ? '...' : 'GIRAR'}
                    </button>
                </div>

                <AnimatePresence>
                    {message && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            className={styles.message}
                        >
                            {message}
                        </motion.div>
                    )}
                </AnimatePresence>
            </Card>
        </div>
    );
};
