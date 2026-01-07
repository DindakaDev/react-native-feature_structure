import { create } from 'zustand';
import { storage } from '../core/storage';

interface UserInfo {
    username?: string;
    password?: string;
}

interface AuthState {
    isAuthenticated: boolean;
    token: string | null;
    userInfo: UserInfo | null;
    isLoading: boolean;
    login: (token: string, userInfo: UserInfo) => Promise<void>;
    logout: () => Promise<void>;
    initialize: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
    isAuthenticated: false,
    token: null,
    userInfo: null,
    isLoading: true,

    initialize: async () => {
        console.log('[AuthStore] Starting initialization...');
        try {
            const token = await storage.get('userToken');
            const userInfoStr = await storage.get('userInfo');
            console.log('[AuthStore] Token retreived:', token);

            set({
                isAuthenticated: !!token,
                token,
                userInfo: userInfoStr ? JSON.parse(userInfoStr) : null,
                isLoading: false
            });
            console.log('[AuthStore] Initialization complete. isLoading set to false.');
        } catch (error) {
            console.error('[AuthStore] Initialization error:', error);
            set({ isLoading: false });
        }
    },

    login: async (token: string, userInfo: UserInfo) => {
        try {
            await storage.set('userToken', token);
            await storage.set('userInfo', JSON.stringify(userInfo));
            set({ isAuthenticated: true, token, userInfo });
        } catch (error) {
            console.error('[AuthStore] Login error:', error);
        }
    },

    logout: async () => {
        try {
            await storage.delete('userToken');
            await storage.delete('userInfo');
            set({ isAuthenticated: false, token: null, userInfo: null });
        } catch (error) {
            console.error('[AuthStore] Logout error:', error);
        }
    },
}));
