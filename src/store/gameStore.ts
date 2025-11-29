import { create } from 'zustand';

interface GameState {
    coins: number;
    energy: number;
    maxEnergy: number;
    shields: number;
    maxShields: number;
    level: number;
    experience: number;
    status: number; // New stat for luxury items
    bonusMode: 'briefcase' | 'vecy' | null;

    // Actions
    setBonusMode: (mode: 'briefcase' | 'vecy' | null) => void;
    addCoins: (amount: number) => void;
    removeCoins: (amount: number) => void;
    useEnergy: (amount: number) => boolean;
    removeEnergy: (amount: number) => void;
    addEnergy: (amount: number) => void;
    addShield: () => void;
    removeShield: () => void;
    addStatus: (amount: number) => void;
}

export const useGameStore = create<GameState>((set, get) => ({
    coins: 1000,
    energy: 50,
    maxEnergy: 50,
    shields: 0,
    maxShields: 3,
    level: 1,
    experience: 0,
    status: 0,
    bonusMode: null,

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

    removeEnergy: (amount) => set((state) => ({
        energy: Math.max(0, state.energy - amount)
    })),

    addEnergy: (amount) => set((state) => ({
        energy: Math.min(state.maxEnergy, state.energy + amount)
    })),

    addShield: () => set((state) => ({
        shields: Math.min(state.maxShields, state.shields + 1)
    })),

    removeShield: () => set((state) => ({
        shields: Math.max(0, state.shields - 1)
    })),

    addStatus: (amount) => set((state) => ({
        status: state.status + amount
    })),

    setBonusMode: (mode: 'briefcase' | 'vecy' | null) => set({ bonusMode: mode }),
}));
