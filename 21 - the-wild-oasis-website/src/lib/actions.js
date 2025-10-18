'use server';

import { revalidatePath } from 'next/cache';
import { auth, signIn, signOut } from './auth';
import supabase from './supabase';
import { getBookings } from './data-service';
import { redirect } from 'next/navigation';

export async function signInAction() {
    await signIn('google', { redirectTo: '/' });
}

export async function signOutAction() {
    await signOut({
        redirectTo: '/',
    });
}

export async function updateGuest(formData) {
    const session = await auth();
    if (!session) throw new Error('You must be logged in!');

    const [nationality, country_flag] = formData.get('nationality').split('%');
    const national_id = formData.get('national_id');

    const updateDate = { nationality, country_flag, national_id };
    const { error } = await supabase.from('guests').update(updateDate).eq('id', session.user.guest_id);

    if (error) throw new Error(error.message);

    revalidatePath('/account/profile');
}

export async function createBooking(bookingData, formData) {
    const session = await auth();
    if (!session) throw new Error('You must be logged in!');

    const newBooking = {
        ...bookingData,
        guest_id: session.user.guest_id,
        number_guests: formData.get('number_guests'),
        observation: formData.get('observation'),
        extra_price: 0,
        total_price: formData.get('cabin_price'),
        is_paid: false,
        has_breakfast: false,
        status: 'unconfirmed',
    };

    const { error } = await supabase.from('bookings').insert([newBooking]);

    if (error) throw new Error(error.message);

    revalidatePath(`/cabins/${bookingData.cabin_id}`);
    redirect('/cabins/thanks');
}

export async function updateBooking(formData) {
    const bookingId = Number(formData.get('booking_id'));
    const session = await auth();
    if (!session) throw new Error('You must be logged in!');

    const guestBookings = await getBookings(session.user.guest_id);
    const guestBookingIds = guestBookings.map(booking => booking.id);

    if (!guestBookingIds.includes(bookingId)) throw new Error('You are not allowed to delete this booking!');

    const updateData = {
        number_guests: Number(formData.get('number_guests')),
        observation: formData.get('observation'),
    };

    const { error } = await supabase.from('bookings').update(updateData).eq('id', bookingId);

    if (error) throw new Error(error.message);

    redirect('/account/reservations');
}

export async function deleteReservation(bookingId) {
    const session = await auth();
    if (!session) throw new Error('You must be logged in!');

    const guestBookings = await getBookings(session.user.guest_id);
    const guestBookingIds = guestBookings.map(booking => booking.id);

    if (!guestBookingIds.includes(bookingId)) throw new Error('You are not allowed to delete this booking!');

    const { error } = await supabase.from('bookings').delete().eq('id', bookingId);

    if (error) throw new Error('Booking could not be deleted');

    revalidatePath('/account/reservations');
}
