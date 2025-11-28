import React from 'react';
import { Coins, Shield, Star } from 'lucide-react';
import { useGameStore } from '../../store/gameStore';
import styles from './Header.module.css';

export const Header: React.FC = () => {
    const { coins, shields, level } = useGameStore();

    return (
        <header className={styles.header}>
            <div className={styles.logo}>
                <h1>VECY</h1>
                <span className={styles.subtitle}>IMPERIO INMOBILIARIO</span>
            </div>

            <div className={styles.stats}>
                <div className={styles.statItem}>
                    <Star className={styles.icon} color="#f1c40f" />
                    <span>Lvl {level}</span>
                </div>
                <div className={styles.statItem}>
                    <Shield className={styles.icon} color="#3498db" />
                    <span>{shields}/3</span>
                </div>
                <div className={styles.statItem}>
                    <Coins className={styles.icon} color="#FFD700" />
                    <span>${coins.toLocaleString()}</span>
                </div>
            </div>
        </header>
    );
};
