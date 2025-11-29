import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import vecyLogo from '../../assets/symbols/vecy_logo_new.png';

export const SplashScreen: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
    const [isVisible, setIsVisible] = useState(true);
    const [powerOn, setPowerOn] = useState(false);

    useEffect(() => {
        // Power-on effect
        setTimeout(() => setPowerOn(true), 100);

        const timer = setTimeout(() => {
            setIsVisible(false);
            setTimeout(onComplete, 500);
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
                        // PÚRPURA INTENSO DEGRADADO (como CRT encendiendo)
                        background: 'linear-gradient(180deg, #1a0033 0%, #4a148c 50%, #6a1b9a 100%)',
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        zIndex: 9999,
                        flexDirection: 'column',
                        overflow: 'hidden'
                    }}
                >
                    {/* Efecto de encendido CRT */}
                    <motion.div
                        initial={{ scaleY: 0, opacity: 0 }}
                        animate={powerOn ? { scaleY: 1, opacity: 1 } : {}}
                        transition={{ duration: 0.3, ease: "easeOut" }}
                        style={{
                            position: 'absolute',
                            top: 0,
                            left: 0,
                            right: 0,
                            bottom: 0,
                            background: 'radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%)',
                            transformOrigin: 'center'
                        }}
                    />

                    {/* Scanlines effect */}
                    <div
                        style={{
                            position: 'absolute',
                            top: 0,
                            left: 0,
                            right: 0,
                            bottom: 0,
                            background: 'repeating-linear-gradient(0deg, rgba(255,255,255,0.03), rgba(255,255,255,0.03) 2px, transparent 2px, transparent 4px)',
                            pointerEvents: 'none'
                        }}
                    />

                    {/* Glow pulse background */}
                    <motion.div
                        animate={{
                            opacity: [0.3, 0.6, 0.3],
                            scale: [1, 1.1, 1]
                        }}
                        transition={{
                            duration: 2,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                        style={{
                            position: 'absolute',
                            width: '600px',
                            height: '600px',
                            borderRadius: '50%',
                            background: 'radial-gradient(circle, rgba(156, 39, 176, 0.4) 0%, transparent 70%)',
                            filter: 'blur(60px)'
                        }}
                    />

                    {/* Logo con efecto de encendido */}
                    <motion.img
                        src={vecyLogo}
                        alt="VECY"
                        initial={{ scale: 0, rotate: -180, filter: 'brightness(0)' }}
                        animate={powerOn ? {
                            scale: 1.8,
                            rotate: 0,
                            filter: 'brightness(1) drop-shadow(0 0 30px rgba(255,255,255,0.5))'
                        } : {}}
                        transition={{ type: "spring", stiffness: 200, damping: 15 }}
                        style={{ width: '180px', marginBottom: '30px', zIndex: 10 }}
                    />

                    {/* Título con efecto neón */}
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={powerOn ? { opacity: 1, y: 0 } : {}}
                        transition={{ delay: 0.4 }}
                        style={{
                            color: 'white',
                            fontSize: '3rem',
                            fontFamily: 'Nunito, sans-serif',
                            fontWeight: 900,
                            letterSpacing: '8px',
                            textShadow: `
                                0 0 10px rgba(255,255,255,0.8),
                                0 0 20px rgba(186,104,200,0.6),
                                0 0 30px rgba(156,39,176,0.4)
                            `,
                            textTransform: 'uppercase',
                            zIndex: 10
                        }}
                    >
                        VECY
                    </motion.h1>

                    {/* Subtítulo con flicker */}
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={powerOn ? {
                            opacity: [0, 1, 0.8, 1],
                        } : {}}
                        transition={{
                            delay: 0.7,
                            duration: 0.3
                        }}
                        style={{
                            color: '#BA68C8',
                            marginTop: '15px',
                            fontSize: '1.2rem',
                            fontWeight: 600,
                            textShadow: '0 0 10px rgba(186,104,200,0.5)',
                            zIndex: 10
                        }}
                    >
                        Iniciando tu imperio inmobiliario...
                    </motion.p>

                    {/* Barra de carga con efecto neón */}
                    <motion.div
                        initial={{ width: 0, opacity: 0 }}
                        animate={powerOn ? { width: '300px', opacity: 1 } : {}}
                        transition={{ delay: 1, duration: 1.5 }}
                        style={{
                            marginTop: '30px',
                            height: '6px',
                            background: 'linear-gradient(90deg, #9C27B0, #BA68C8, #9C27B0)',
                            borderRadius: '10px',
                            boxShadow: '0 0 20px rgba(156,39,176,0.8)',
                            zIndex: 10
                        }}
                    />
                </motion.div>
            )}
        </AnimatePresence>
    );
};
