import Constants from 'expo-constants';

export const ENV = {
    apiUrl: Constants.expoConfig?.extra?.API_URL || 'https://api.fallback.com',
    isProd: Constants.expoConfig?.extra?.ENV_NAME === 'prod',
    enableLogs: Constants.expoConfig?.extra?.ENABLE_LOGS === 'true',
};
