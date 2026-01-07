import { useMutation } from '@tanstack/react-query';
import { Alert } from 'react-native';
import { authService } from '../services/authService';
import { useAuthStore } from '../../../store/useAuthStore';
import { LoginPayload } from '../types/Auth';

export const useLogin = () => {
    const loginToStore = useAuthStore((state) => state.login);

    const mutation = useMutation({
        mutationFn: (payload: LoginPayload) => authService.login(payload),
        onSuccess: async (data) => {
            await loginToStore(data.token);
            Alert.alert('Success', `Welcome back ${data.email}`);
        },
        onError: (error: Error) => {
            Alert.alert('Error', error.message);
        },
    });

    return {
        login: mutation.mutate,
        isLoading: mutation.isPending,
    };
};
