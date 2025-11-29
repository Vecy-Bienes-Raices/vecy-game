import React from 'react';
import { Coins, Shield, Star } from 'lucide-react';
import { useGameStore } from '../../store/gameStore';
import vecyLogo from '../../assets/symbols/vecy_logo_new.png';
import styles from './Header.module.css';

export const Header: React.FC = () => {
    const { coins, shields, level, status } = useGameStore();

    return (
        <header className={styles.header}>
            <div className={styles.logo}>
                <img src={vecyLogo} alt="VECY Logo" className={styles.logoImage} />
                <div className={styles.titleContainer}>
                    <h1>VECY</h1>
                    <span className={styles.subtitle}>IMPERIO INMOBILIARIO</span>
                </div>
            </div>

            <div className={styles.stats}>
                <div className={styles.statItem}>
                    <Star className={styles.icon} color="#f1c40f" />
                    <span>Lvl {level}</span>
                </div>
                {status > 0 && (
                    <div className={styles.statItem}>
                        <span style={{ fontSize: '1.2rem' }}>👑</span>
                        <span>{status}</span>
                    </div>
                )}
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
