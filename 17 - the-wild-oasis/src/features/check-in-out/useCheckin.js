import { useMutation, useQueryClient } from '@tanstack/react-query';
import { updateBooking } from '../../services/apiBookings';
import { useNavigate } from 'react-router';

export function useCheckin() {
    const queryClient = useQueryClient();
    const navigate = useNavigate();

    const { mutateAsync: checkin, isPending: isCheckingIn } = useMutation({
        mutationFn: ({ bookingId, breakfast = {} }) =>
            updateBooking(bookingId, { status: 'checked-in', is_paid: true, ...breakfast }),
        onSuccess() {
            queryClient.invalidateQueries({ active: true });

            navigate('/dashboard');
        },
    });

    return { checkin, isCheckingIn };
}
