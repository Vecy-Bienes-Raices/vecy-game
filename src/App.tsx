import { useState } from 'react';
import { Header } from './components/ui/Header';
import { SlotMachine } from './features/game/SlotMachine';
import { District } from './features/districts/District';
import { AvatarEditor } from './features/user/AvatarEditor';
import { Button } from './components/ui/Button';
import { User } from 'lucide-react';
import styles from './App.module.css';

function App() {
  const [isAvatarOpen, setIsAvatarOpen] = useState(false);

  return (
    <div className={styles.app}>
      <Header />

      {/* Floating Avatar Button */}
      <div className={styles.avatarTrigger}>
        <Button
          variant="secondary"
          onClick={() => setIsAvatarOpen(true)}
          className={styles.avatarBtn}
        >
          <User size={20} />
          MI AGENTE
        </Button>
      </div>

      <AvatarEditor isOpen={isAvatarOpen} onClose={() => setIsAvatarOpen(false)} />

      <main className={styles.main}>
        <div className={styles.gameArea}>
          <h2 className={styles.sectionTitle}>EL MERCADO</h2>
          <SlotMachine />
          <District />
        </div>
      </main>
    </div>
  );
}

export default App;
