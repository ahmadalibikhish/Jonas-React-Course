import SubmitButton from '@/components/SubmitButton';
import { updateBooking } from '@/lib/actions';
import { getBooking, getCabin } from '@/lib/data-service';

export default async function Page({ params }) {
    const { reservationId } = await params;

    const { observation, number_guests, cabin_id } = await getBooking(reservationId);
    const { max_capacity } = await getCabin(cabin_id);

    return (
        <div>
            <h2 className="font-semibold text-2xl text-accent-400 mb-7">Edit Reservation #{reservationId}</h2>

            <form action={updateBooking} className="bg-primary-900 py-8 px-12 text-lg flex gap-6 flex-col">
                <input type="hidden" name="booking_id" value={reservationId} />

                <div className="space-y-2">
                    <label htmlFor="number_guests">How many guests?</label>
                    <select
                        name="number_guests"
                        id="number_guests"
                        className="px-5 py-3 bg-primary-200 text-primary-800 w-full shadow-sm rounded-sm"
                        defaultValue={number_guests}
                        required
                    >
                        <option value="" key="">
                            Select number of guests...
                        </option>
                        {Array.from({ length: max_capacity }, (_, i) => i + 1).map(x => (
                            <option value={x} key={x}>
                                {x} {x === 1 ? 'guest' : 'guests'}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="space-y-2">
                    <label htmlFor="observation">Anything we should know about your stay?</label>
                    <textarea
                        name="observation"
                        className="px-5 py-3 bg-primary-200 text-primary-800 w-full shadow-sm rounded-sm"
                        defaultValue={observation}
                    />
                </div>

                <div className="flex justify-end items-center gap-6">
                    <SubmitButton>Update Reservation</SubmitButton>
                </div>
            </form>
        </div>
    );
}
