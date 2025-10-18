import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteBooking as deleteBookingApi } from '../../services/apiBookings';

export function useDeleteBooking() {
    const queryClient = useQueryClient();

    const { mutateAsync: deleteBooking, isPending: isDeleteBooking } = useMutation({
        mutationFn: bookingId => deleteBookingApi(bookingId),
        onSuccess() {
            queryClient.invalidateQueries({ queryKey: ['bookings'] });
        },
    });

    return { deleteBooking, isDeleteBooking };
}
