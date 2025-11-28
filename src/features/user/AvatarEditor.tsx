import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Shirt, Glasses, Sparkles, X, Check } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { soundManager } from '../../utils/SoundManager';
import styles from './AvatarEditor.module.css';

interface AvatarConfig {
    gender: 'male' | 'female';
    skinTone: string;
    outfit: 'casual' | 'executive' | 'tycoon';
    accessory: 'none' | 'glasses' | 'hat' | 'chain';
}

const SKIN_TONES = ['#F5D0C5', '#E0AC69', '#8D5524', '#3C2E28'];
const OUTFITS = [
    { id: 'casual', name: 'Urbano', color: '#3498db' },
    { id: 'executive', name: 'Ejecutivo', color: '#2c3e50' },
    { id: 'tycoon', name: 'Magnate', color: '#f1c40f' },
];
const ACCESSORIES = [
    { id: 'none', name: 'Ninguno', icon: X },
    { id: 'glasses', name: 'Gafas', icon: Glasses },
    { id: 'chain', name: 'Cadena', icon: Sparkles },
];

interface AvatarEditorProps {
    isOpen: boolean;
    onClose: () => void;
}

export const AvatarEditor: React.FC<AvatarEditorProps> = ({ isOpen, onClose }) => {
    const [config, setConfig] = useState<AvatarConfig>({
        gender: 'male',
        skinTone: SKIN_TONES[1],
        outfit: 'executive',
        accessory: 'none',
    });

    const handleChange = (key: keyof AvatarConfig, value: any) => {
        soundManager.playUISelect();
        setConfig(prev => ({ ...prev, [key]: value }));
    };

    const handleSave = () => {
        soundManager.playEquip();
        // Here we would save to store
        onClose();
    };

    if (!isOpen) return null;

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className={styles.overlay}
        >
            <motion.div
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                className={styles.modal}
            >
                <div className={styles.header}>
                    <h2>CAMERINO VIP</h2>
                    <button onClick={onClose} className={styles.closeBtn}><X /></button>
                </div>

                <div className={styles.content}>
                    {/* Character Preview Area */}
                    <div className={styles.previewArea}>
                        <div className={styles.spotlight}></div>
                        <motion.div
                            key={JSON.stringify(config)}
                            initial={{ scale: 0.9, opacity: 0.8 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ type: "spring", stiffness: 300 }}
                            className={styles.character}
                        >
                            {/* Abstract Character Representation */}
                            <div className={styles.head} style={{ backgroundColor: config.skinTone }}>
                                {config.accessory === 'glasses' && <div className={styles.glasses}>🕶️</div>}
                            </div>
                            <div className={styles.body} style={{
                                backgroundColor: OUTFITS.find(o => o.id === config.outfit)?.color
                            }}>
                                {config.accessory === 'chain' && <div className={styles.chain}>⛓️</div>}
                                <div className={styles.logo}>V</div>
                            </div>
                            <div className={styles.legs} style={{ backgroundColor: '#1a1a1a' }}></div>
                        </motion.div>
                    </div>

                    {/* Controls */}
                    <div className={styles.controls}>
                        <div className={styles.section}>
                            <h3>TONO DE PIEL</h3>
                            <div className={styles.optionsRow}>
                                {SKIN_TONES.map(tone => (
                                    <button
                                        key={tone}
                                        className={`${styles.colorOption} ${config.skinTone === tone ? styles.selected : ''}`}
                                        style={{ backgroundColor: tone }}
                                        onClick={() => handleChange('skinTone', tone)}
                                    />
                                ))}
                            </div>
                        </div>

                        <div className={styles.section}>
                            <h3>ESTILO</h3>
                            <div className={styles.optionsGrid}>
                                {OUTFITS.map(outfit => (
                                    <button
                                        key={outfit.id}
                                        className={`${styles.optionBtn} ${config.outfit === outfit.id ? styles.selected : ''}`}
                                        onClick={() => handleChange('outfit', outfit.id)}
                                    >
                                        <Shirt size={16} />
                                        {outfit.name}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className={styles.section}>
                            <h3>ACCESORIOS</h3>
                            <div className={styles.optionsGrid}>
                                {ACCESSORIES.map(acc => (
                                    <button
                                        key={acc.id}
                                        className={`${styles.optionBtn} ${config.accessory === acc.id ? styles.selected : ''}`}
                                        onClick={() => handleChange('accessory', acc.id)}
                                    >
                                        <acc.icon size={16} />
                                        {acc.name}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <Button variant="primary" size="lg" className={styles.saveBtn} onClick={handleSave}>
                            <Check size={20} style={{ marginRight: 8 }} />
                            GUARDAR LOOK
                        </Button>
                    </div>
                </div>
            </motion.div>
        </motion.div>
    );
};
