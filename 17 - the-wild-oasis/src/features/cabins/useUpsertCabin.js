import { useMutation, useQueryClient } from '@tanstack/react-query';

import { upsertCabin } from '../../services/apiCabins';

export function useUpsertCabin() {
    const queryClient = useQueryClient();

    const { mutateAsync: upsert, isPending: isUpserting } = useMutation({
        mutationFn: ({ data, id }) => upsertCabin(data, id),
        onSuccess() {
            queryClient.invalidateQueries({ queryKey: ['cabins'] });
        },
        // onError(err) {
        //     toast.error(err.message);
        // },
    });

    return { upsert, isUpserting };
}
