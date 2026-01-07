import axios from 'axios'

import { Config } from './config/config'

// Create axios instance
const api = axios.create({
    baseURL: Config.API_URL,
    timeout: 1000,
})

// Add mock adapter logic if needed, or just standard axios usage
// For this demo, we will use it directly but mocks are inside service

export { api }
