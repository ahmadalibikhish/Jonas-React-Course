import { useMutation, useQueryClient } from '@tanstack/react-query';
import { updateBooking } from '../../services/apiBookings';

export function useCheckout() {
    const queryClient = useQueryClient();

    const { mutateAsync: checkout, isPending: isCheckingOut } = useMutation({
        mutationFn: bookingId => updateBooking(bookingId, { status: 'checked-out' }),
        onSuccess() {
            queryClient.invalidateQueries({ active: true });
        },
    });

    return { checkout, isCheckingOut };
}
