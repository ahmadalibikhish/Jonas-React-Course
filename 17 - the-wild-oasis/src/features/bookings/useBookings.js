import { useQuery, useQueryClient } from '@tanstack/react-query';
import { getBookings } from '../../services/apiBookings';
import { useSearchParams } from 'react-router';
import { PAGE_SIZE } from '../../utils/constants';

export function useBookings() {
    const queryClient = useQueryClient();
    const [searchParams] = useSearchParams();

    // Filter
    const filterValue = searchParams.get('status');
    const filter =
        !filterValue || filterValue === 'all' ? null : { field: 'status', value: filterValue, method: 'eq' };

    // Sort
    const sortByRaw = searchParams.get('sortBy') || 'start_date-desc';
    const [field, direction] = sortByRaw.split('-');
    const sortBy = { field, direction };

    // Pagination
    const page = Number(searchParams.get('page')) || 1;

    // Query
    const {
        data: { data: bookings, count } = {},
        isPending,
        error,
    } = useQuery({
        queryKey: ['bookings', filter, sortBy, page],
        queryFn: () => getBookings(filter, sortBy, page),
    });

    // Pre Fetching
    const pageCount = Math.ceil(count / PAGE_SIZE);

    if (page < pageCount)
        queryClient.prefetchQuery({
            queryKey: ['bookings', filter, sortBy, page + 1],
            queryFn: () => getBookings(filter, sortBy, page + 1),
        });

    if (page > 1)
        queryClient.prefetchQuery({
            queryKey: ['bookings', filter, sortBy, page - 1],
            queryFn: () => getBookings(filter, sortBy, page - 1),
        });

    return { bookings, count, isPending, error };
}
