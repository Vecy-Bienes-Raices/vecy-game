import React from 'react';

import { Zap, Shield, ShoppingBag, Car, Watch } from 'lucide-react';
import { useGameStore } from '../../store/gameStore';
import { soundManager } from '../../utils/SoundManager';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import styles from './Shop.module.css';

const SHOP_ITEMS = [
  {
    id: 'energy_pack',
    name: 'Café Doble',
    description: '+10 Energía',
    icon: Zap,
    price: 500,
    type: 'consumable',
    action: (store: any) => store.addEnergy(10)
  },
  {
    id: 'shield',
    name: 'Seguridad Privada',
    description: '+1 Escudo',
    icon: Shield,
    price: 1500,
    type: 'consumable',
    action: (store: any) => store.addShield()
  },
  {
    id: 'watch',
    name: 'Rolex de Oro',
    description: 'Status +10',
    icon: Watch,
    price: 5000,
    type: 'luxury',
    action: (store: any) => store.addStatus(10)
  },
  {
    id: 'car',
    name: 'Tesla Model S',
    description: 'Status +50',
    icon: Car,
    price: 25000,
    type: 'luxury',
    action: (store: any) => store.addStatus(50)
  },
];

export const Shop: React.FC = () => {
  const store = useGameStore();
  const { coins, removeCoins } = store;

  const handleBuy = (item: typeof SHOP_ITEMS[0]) => {
    if (coins >= item.price) {
      soundManager.playEquip(); // Use equip sound for purchase
      removeCoins(item.price);
      item.action(store);
      // Ideally show a success toast here
    } else {
      // Show error sound/toast
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2 className={styles.title}>
          <ShoppingBag className={styles.icon} />
          TIENDA DE LUJO
        </h2>
        <p className={styles.subtitle}>Invierte en tu éxito</p>
      </div>

      <div className={styles.grid}>
        {SHOP_ITEMS.map((item) => {
          const canAfford = coins >= item.price;

          return (
            <Card key={item.id} className={styles.itemCard}>
              <div className={`${styles.iconWrapper} ${styles[item.type]}`}>
                <item.icon size={32} />
              </div>

              <div className={styles.info}>
                <h3>{item.name}</h3>
                <p>{item.description}</p>
              </div>

              <Button
                size="sm"
                variant={canAfford ? 'primary' : 'secondary'}
                onClick={() => handleBuy(item)}
                disabled={!canAfford}
                className={styles.buyBtn}
              >
                ${item.price.toLocaleString()}
              </Button>
            </Card>
          );
        })}
      </div>
    </div>
  );
};
