import { getBookedDatesByCabinId, getSettings } from '@/lib/data-service';
import DateSelector from './DateSelector';
import ReservationForm from './ReservationForm';
import { auth } from '@/lib/auth';
import LoginMessage from './LoginMessage';

export default async function Reservation({ cabin }) {
    const [bookedDates, settings] = await Promise.all([getBookedDatesByCabinId(cabin.id), getSettings()]);

    const session = await auth();

    return (
        <div className="grid grid-cols-2 border border-primary-800 min-h-[400px]">
            <DateSelector cabin={cabin} settings={settings} bookedDates={bookedDates} />

            {session?.user ? <ReservationForm cabin={cabin} user={session.user} /> : <LoginMessage />}
        </div>
    );
}
