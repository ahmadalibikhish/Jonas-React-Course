import { useQuery } from '@tanstack/react-query';
import { useSearchParams } from 'react-router';

import { getStaysAfterDate } from '../../services/apiBookings';
import { subDays } from 'date-fns';

export function useRecentStays() {
    const [searchParams] = useSearchParams();

    const numDays = Number(searchParams.get('last')) || 7;
    const queryDate = subDays(new Date(), numDays).toISOString();

    const { data: stays = [], isPending: isPendingStays } = useQuery({
        queryKey: ['stays', `last-${numDays}`],
        queryFn: () => getStaysAfterDate(queryDate),
    });

    const confirmedStays = stays.filter(
        stay => stay.status === 'checked-in' || stay.status === 'checked-out'
    );

    return { stays, isPendingStays, numDays, confirmedStays };
}
