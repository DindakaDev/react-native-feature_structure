export interface AppConfig {
    API_URL: string;
    ENV: 'test' | 'prod';
}

const testConfig: AppConfig = {
    API_URL: 'https://test-api.myserver.com',
    ENV: 'test',
};

const prodConfig: AppConfig = {
    API_URL: 'https://api.myserver.com',
    ENV: 'prod',
};

// Use __DEV__ to determine the default environment
const isDev = __DEV__;

export const Config: AppConfig = isDev ? testConfig : prodConfig;
