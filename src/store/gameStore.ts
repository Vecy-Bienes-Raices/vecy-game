import { create } from 'zustand';

interface GameState {
    coins: number;
    energy: number;
    maxEnergy: number;
    shields: number;
    maxShields: number;
    level: number;
    experience: number;

    // Actions
    addCoins: (amount: number) => void;
    removeCoins: (amount: number) => void;
    useEnergy: (amount: number) => boolean;
    addEnergy: (amount: number) => void;
    addShield: () => void;
    removeShield: () => void;
}

export const useGameStore = create<GameState>((set, get) => ({
    coins: 1000, // Starting capital
    energy: 50,
    maxEnergy: 50,
    shields: 0,
    maxShields: 3,
    level: 1,
    experience: 0,

    addCoins: (amount) => set((state) => ({ coins: state.coins + amount })),
    removeCoins: (amount) => set((state) => ({ coins: Math.max(0, state.coins - amount) })),

    useEnergy: (amount) => {
        const { energy } = get();
        if (energy >= amount) {
            set({ energy: energy - amount });
            return true;
        }
        return false;
    },

    addEnergy: (amount) => set((state) => ({
        energy: Math.min(state.maxEnergy, state.energy + amount)
    })),

    addShield: () => set((state) => ({
        shields: Math.min(state.maxShields, state.shields + 1)
    })),

    removeShield: () => set((state) => ({
        shields: Math.max(0, state.shields - 1)
    })),
}));
