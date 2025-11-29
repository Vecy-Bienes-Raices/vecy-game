import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import vecyLogo from '../../assets/symbols/vecy_logo_new.png';

export const SplashScreen: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
    const [isVisible, setIsVisible] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsVisible(false);
            setTimeout(onComplete, 500); // Wait for exit animation
        }, 2500);
        return () => clearTimeout(timer);
    }, [onComplete]);

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                    style={{
                        position: 'fixed',
                        top: 0,
                        left: 0,
                        width: '100vw',
                        height: '100vh',
                        background: 'linear-gradient(135deg, #240b36 0%, #c31432 100%)', // Intense Purple/Red Gradient
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        zIndex: 9999,
                        flexDirection: 'column'
                    }}
                >
                    <motion.img
                        src={vecyLogo}
                        alt="VECY"
                        initial={{ scale: 0, rotate: -180 }}
                        animate={{ scale: 1.5, rotate: 0 }}
                        transition={{ type: "spring", stiffness: 260, damping: 20 }}
                        style={{ width: '150px', marginBottom: '20px' }}
                    />
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                        style={{ color: 'white', fontSize: '2rem', fontFamily: 'sans-serif' }}
                    >
                        VECY
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.8 }}
                        style={{ color: 'white', marginTop: '10px' }}
                    >
                        Cargando tu imperio...
                    </motion.p>
                </motion.div>
            )}
        </AnimatePresence>
    );
};
