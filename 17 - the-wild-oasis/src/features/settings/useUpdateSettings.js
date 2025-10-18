import { useMutation, useQueryClient } from '@tanstack/react-query';
import { updateSetting } from '../../services/apiSettings';

export function useUpdateSettings() {
    const queryClient = useQueryClient();

    const { mutateAsync: updateSettings, isPending: isUpdating } = useMutation({
        mutationFn: updateSetting,
        onSuccess() {
            queryClient.invalidateQueries({ queryKey: ['settings'] });
        },
    });

    return { updateSettings, isUpdating };
}
