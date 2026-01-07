import { LoginPayload, User } from '../types/Auth'
import { api } from '../../../core/api'
import { ENV } from '../../../shared/config'

export const authService = {
    login: async (payload: LoginPayload): Promise<User> => {
        // Simulate API delay
        console.log('sdsd:' + ENV.apiUrl);
        await new Promise(resolve => setTimeout(resolve, 1000))

        // Check credentials (mock logic)
        if (payload.password === 'error') {
            throw new Error('Invalid credentials')
        }

        // We could use api.post here in real scenario
        // await api.post('/login', payload)

        return {
            id: '1',
            email: payload.email,
            token: 'mock-jwt-token-xyz-123',
        }
    },
}
