'use client';

import { usePathname, useSearchParams } from 'next/navigation';
import { useRouter } from 'next/navigation';

export default function Filter() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const pathname = usePathname();

    const activeFilter = searchParams.get('capacity') ?? 'all';

    function handleFilter(filter) {
        const params = new URLSearchParams(searchParams);
        params.set('capacity', filter);

        router.replace(`${pathname}?${params.toString()}`, { scroll: false });
    }

    return (
        <div className="border border-primary-800 flex">
            <FilterButton activeFilter={activeFilter} filter="all" onFilter={handleFilter}>
                All cabins
            </FilterButton>

            <FilterButton activeFilter={activeFilter} filter="small" onFilter={handleFilter}>
                1&mdash;3 guests
            </FilterButton>

            <FilterButton activeFilter={activeFilter} filter="medium" onFilter={handleFilter}>
                4&mdash;7 guests
            </FilterButton>

            <FilterButton activeFilter={activeFilter} filter="large" onFilter={handleFilter}>
                8&mdash;12 guests
            </FilterButton>
        </div>
    );
}

function FilterButton({ activeFilter, filter, onFilter, children }) {
    return (
        <button
            className={`px-5 py-2 cursor-pointer hover:bg-primary-700 ${
                activeFilter === filter ? 'bg-primary-700 text-primary-50' : ''
            }`}
            onClick={() => onFilter(filter)}
        >
            {children}
        </button>
    );
}
