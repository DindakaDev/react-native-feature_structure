import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { peopleService } from '../services/peopleService';
import type { Person } from '../../../core/database';

export const usePeople = () => {
    const queryClient = useQueryClient();

    const { data: people = [], isLoading, refetch } = useQuery({
        queryKey: ['people'],
        queryFn: () => peopleService.getAllPeople(),
    });

    const addPersonMutation = useMutation({
        mutationFn: (data: { name: string; age: number }) =>
            Promise.resolve(peopleService.addPerson(data)),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['people'] });
        },
    });

    const deletePersonMutation = useMutation({
        mutationFn: (id: string) =>
            Promise.resolve(peopleService.deletePerson(id)),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['people'] });
        },
    });

    return {
        people,
        isLoading,
        addPerson: addPersonMutation.mutate,
        deletePerson: deletePersonMutation.mutate,
        isAdding: addPersonMutation.isPending,
        refetch,
    };
};
