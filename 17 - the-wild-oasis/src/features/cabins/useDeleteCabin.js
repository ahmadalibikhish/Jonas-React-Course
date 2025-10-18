import { useMutation, useQueryClient } from '@tanstack/react-query';

import { deleteCabin as deleteCabinApi } from '../../services/apiCabins';

export function useDeleteCabin() {
    const queryClient = useQueryClient();

    const { mutateAsync: deleteCabin, isPending: isDeleting } = useMutation({
        mutationFn: deleteCabinApi,
        onSuccess() {
            queryClient.invalidateQueries({ queryKey: ['cabins'] });
        },
        // onError(err) {
        //     toast.error(err.message);
        // },
    });

    return { deleteCabin, isDeleting };
}
