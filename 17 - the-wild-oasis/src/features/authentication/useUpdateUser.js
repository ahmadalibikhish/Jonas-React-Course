import { useMutation, useQueryClient } from '@tanstack/react-query';

import { updateCurrentUser } from '../../services/apiAuth';

export function useUpdateUser() {
    const queryClient = useQueryClient();

    const { mutateAsync: updateUser, isPending } = useMutation({
        mutationFn: updateCurrentUser,
        onSuccess({ user }) {
            queryClient.setQueryData(['user'], user);
            // queryClient.invalidateQueries({ queryKey: ['user'] });
        },
    });

    return { updateUser, isPending };
}
