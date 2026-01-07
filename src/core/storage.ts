import * as SecureStore from 'expo-secure-store';

export const storage = {
    set: async (key: string, value: string): Promise<void> => {
        try {
            await SecureStore.setItemAsync(key, value);
        } catch (error) {
            console.error(`Error saving ${key} to SecureStore:`, error);
        }
    },

    get: async (key: string): Promise<string | null> => {
        try {
            return await SecureStore.getItemAsync(key);
        } catch (error) {
            console.error(`Error reading ${key} from SecureStore:`, error);
            return null;
        }
    },

    delete: async (key: string): Promise<void> => {
        try {
            await SecureStore.deleteItemAsync(key);
        } catch (error) {
            console.error(`Error deleting ${key} from SecureStore:`, error);
        }
    },
};
