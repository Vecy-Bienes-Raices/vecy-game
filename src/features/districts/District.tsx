import React from 'react';
import { motion } from 'framer-motion';
import { Home, Building, Building2, Landmark, Trees } from 'lucide-react';
import { useGameStore } from '../../store/gameStore';
import { soundManager } from '../../utils/SoundManager';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import styles from './District.module.css';

// District 1: Barrio Popular Assets
const ASSETS = [
    { id: 1, name: 'Tienda', icon: Home, baseCost: 1000, maxLevel: 5 },
    { id: 2, name: 'Parque', icon: Trees, baseCost: 1500, maxLevel: 5 },
    { id: 3, name: 'Casa Esquinera', icon: Building, baseCost: 2500, maxLevel: 5 },
    { id: 4, name: 'Miscelánea', icon: Building2, baseCost: 4000, maxLevel: 5 },
    { id: 5, name: 'Alcaldía Local', icon: Landmark, baseCost: 8000, maxLevel: 5 },
];

export const District: React.FC = () => {
    const { coins, removeCoins } = useGameStore();
    // In a real app, asset levels would be in the store. 
    // For this prototype, we'll use local state to simulate it, 
    // but ideally this should be in the global store to persist.
    const [assetLevels, setAssetLevels] = React.useState<Record<number, number>>({
        1: 0, 2: 0, 3: 0, 4: 0, 5: 0
    });

    const getCost = (assetId: number) => {
        const level = assetLevels[assetId];
        const asset = ASSETS.find(a => a.id === assetId)!;
        // Exponential cost curve: Base * 1.5^Level
        return Math.floor(asset.baseCost * Math.pow(1.5, level));
    };

    const upgradeAsset = (assetId: number) => {
        const cost = getCost(assetId);
        if (coins >= cost && assetLevels[assetId] < 5) {
            soundManager.playBuild();
            removeCoins(cost);
            setAssetLevels(prev => ({
                ...prev,
                [assetId]: prev[assetId] + 1
            }));
        }
    };

    const totalStars = Object.values(assetLevels).reduce((a, b) => a + b, 0);
    const isDistrictComplete = totalStars === ASSETS.length * 5;

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <h2 className={styles.title}>DISTRITO 1: BARRIO POPULAR</h2>
                <div className={styles.progress}>
                    <span>⭐ {totalStars}/25</span>
                </div>
            </div>

            <div className={styles.grid}>
                {ASSETS.map((asset) => {
                    const level = assetLevels[asset.id];
                    const cost = getCost(asset.id);
                    const isMaxed = level >= asset.maxLevel;
                    const canAfford = coins >= cost;

                    return (
                        <Card key={asset.id} className={styles.assetCard}>
                            <div className={styles.assetIcon}>
                                <asset.icon size={48} color={level > 0 ? '#FFD700' : '#4a5568'} />
                                {level > 0 && (
                                    <div className={styles.stars}>
                                        {Array.from({ length: level }).map((_, i) => (
                                            <span key={i}>⭐</span>
                                        ))}
                                    </div>
                                )}
                            </div>

                            <h3 className={styles.assetName}>{asset.name}</h3>

                            {!isMaxed ? (
                                <Button
                                    size="sm"
                                    variant={canAfford ? 'primary' : 'secondary'}
                                    onClick={() => upgradeAsset(asset.id)}
                                    disabled={!canAfford}
                                    className={styles.upgradeButton}
                                >
                                    {canAfford ? 'MEJORAR' : 'FALTAN'} ${cost.toLocaleString()}
                                </Button>
                            ) : (
                                <div className={styles.completed}>¡COMPLETADO!</div>
                            )}
                        </Card>
                    );
                })}
            </div>

            {isDistrictComplete && (
                <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className={styles.districtComplete}
                >
                    <h2>¡DISTRITO COMPLETADO!</h2>
                    <p>¡Eres el Patrón del Barrio!</p>
                    <Button size="lg">VIAJAR AL SIGUIENTE DISTRITO</Button>
                </motion.div>
            )}
        </div>
    );
};
