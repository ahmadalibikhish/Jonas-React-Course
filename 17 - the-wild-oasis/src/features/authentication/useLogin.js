import { useMutation, useQueryClient } from '@tanstack/react-query';
import { login as loginApi } from '../../services/apiAuth';
import { useNavigate } from 'react-router';

export function useLogin() {
    const queryClient = useQueryClient();
    const navigate = useNavigate();

    const { mutateAsync: login, isPending } = useMutation({
        mutationFn: loginApi,
        onSuccess(user) {
            queryClient.setQueryData(['user'], user);

            navigate('/dashboard', { replace: true });
        },
    });

    return { login, isPending };
}
