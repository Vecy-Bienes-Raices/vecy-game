import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Header } from './components/ui/Header';
import { SplashScreen } from './components/ui/SplashScreen';
import { SlotMachine } from './features/game/SlotMachine';
import { District } from './features/districts/District';
import { AvatarEditor } from './features/user/AvatarEditor';
import { Shop } from './features/shop/Shop';
import { BonusGame } from './features/game/BonusGame';
import { Button } from './components/ui/Button';
import { User, Home, ShoppingBag, Zap } from 'lucide-react';
import { useGameStore } from './store/gameStore';
import styles from './App.module.css';

type GameScene = 'machine' | 'properties' | 'shop';

function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [isAvatarOpen, setIsAvatarOpen] = useState(false);
  const [activeScene, setActiveScene] = useState<GameScene>('machine');

  const { bonusMode, setBonusMode, addCoins } = useGameStore();

  const handleBonusComplete = (reward: number) => {
    addCoins(reward);
    setBonusMode(null);
  };

  if (showSplash) {
    return <SplashScreen onComplete={() => setShowSplash(false)} />;
  }

  return (
    <div className={styles.app}>
      {/* FULL SCREEN: Coin Master Style */}

      {/* Top Bar - Always Visible */}
      <Header />

      {/* Bonus Game Overlay */}
      <AnimatePresence>
        {bonusMode && (
          <BonusGame type={bonusMode} onComplete={handleBonusComplete} />
        )}
      </AnimatePresence>

      {/* Avatar Editor Modal */}
      <AvatarEditor isOpen={isAvatarOpen} onClose={() => setIsAvatarOpen(false)} />

      {/* MAIN GAME AREA - Scene Based (No Scroll) */}
      <main className={styles.gameScreen}>
        {activeScene === 'machine' && <SlotMachine />}
        {activeScene === 'properties' && <District />}
        {activeScene === 'shop' && <Shop />}
      </main>

      {/* Bottom Navigation - Coin Master Style */}
      <nav className={styles.bottomNav}>
        <button
          className={`${styles.navBtn} ${activeScene === 'machine' ? styles.active : ''}`}
          onClick={() => setActiveScene('machine')}
        >
          <Zap size={24} />
          <span>Máquina</span>
        </button>

        <button
          className={`${styles.navBtn} ${activeScene === 'properties' ? styles.active : ''}`}
          onClick={() => setActiveScene('properties')}
        >
          <Home size={24} />
          <span>Propiedades</span>
        </button>

        <button
          className={`${styles.navBtn} ${activeScene === 'shop' ? styles.active : ''}`}
          onClick={() => setActiveScene('shop')}
        >
          <ShoppingBag size={24} />
          <span>Tienda</span>
        </button>

        <button
          className={styles.navBtn}
          onClick={() => setIsAvatarOpen(true)}
        >
          <User size={24} />
          <span>Perfil</span>
        </button>
      </nav>
    </div>
  );
}

export default App;
