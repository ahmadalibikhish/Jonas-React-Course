import { unstable_noStore as noStore } from 'next/cache';

import CabinCard from '@/components/CabinCard';
import { getCabins } from '@/lib/data-service';

export default async function CabinList({ capacity }) {
    noStore();

    const cabins = await getCabins();

    if (!cabins?.length) return null;

    let displayedCabins = [];
    if (capacity === 'all') displayedCabins = cabins;
    else if (capacity === 'small') displayedCabins = cabins.filter(cabin => cabin.max_capacity <= 3);
    else if (capacity === 'medium')
        displayedCabins = cabins.filter(cabin => cabin.max_capacity >= 4 && cabin.max_capacity <= 7);
    else if (capacity === 'large') displayedCabins = cabins.filter(cabin => cabin.max_capacity >= 8);

    return (
        <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 xl:gap-14">
            {displayedCabins.map(cabin => (
                <CabinCard cabin={cabin} key={cabin.id} />
            ))}
        </div>
    );
}
