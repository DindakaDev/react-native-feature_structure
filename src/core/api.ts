import axios from 'axios'

// Create axios instance
const api = axios.create({
    baseURL: 'https://fake-api.com', // Fake URL
    timeout: 1000,
})

// Add mock adapter logic if needed, or just standard axios usage
// For this demo, we will use it directly but mocks are inside service

export { api }
