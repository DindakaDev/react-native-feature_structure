import { create } from 'zustand';
import { storage } from '../core/storage';

interface AuthState {
    isAuthenticated: boolean;
    token: string | null;
    isLoading: boolean;
    login: (token: string) => Promise<void>;
    logout: () => Promise<void>;
    initialize: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
    isAuthenticated: false,
    token: null,
    isLoading: true,

    initialize: async () => {
        console.log('[AuthStore] Starting initialization...');
        try {
            const token = await storage.get('userToken');
            console.log('[AuthStore] Token retreived:', token);

            set({
                isAuthenticated: !!token,
                token,
                isLoading: false
            });
            console.log('[AuthStore] Initialization complete. isLoading set to false.');
        } catch (error) {
            console.error('[AuthStore] Initialization error:', error);
            set({ isLoading: false });
        }
    },

    login: async (token: string) => {
        try {
            await storage.set('userToken', token);
            set({ isAuthenticated: true, token });
        } catch (error) {
            console.error('[AuthStore] Login error:', error);
        }
    },

    logout: async () => {
        try {
            await storage.delete('userToken');
            set({ isAuthenticated: false, token: null });
        } catch (error) {
            console.error('[AuthStore] Logout error:', error);
        }
    },
}));
