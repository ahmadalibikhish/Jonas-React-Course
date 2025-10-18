import { useQuery } from '@tanstack/react-query';
import { useSearchParams } from 'react-router';

import { getBookingsAfterDate } from '../../services/apiBookings';
import { subDays } from 'date-fns';

export function useRecentBookings() {
    const [searchParams] = useSearchParams();

    const numDays = Number(searchParams.get('last')) || 7;
    const queryDate = subDays(new Date(), numDays).toISOString();

    const { data: bookings, isPending: isPendingBookings } = useQuery({
        queryKey: ['bookings', `last-${numDays}`],
        queryFn: () => getBookingsAfterDate(queryDate),
    });

    return { bookings, isPendingBookings };
}
