import { useEffect, useState } from 'react';
import styled from 'styled-components';

import { useBooking } from '../bookings/useBooking';
import BookingDataBox from '../../features/bookings/BookingDataBox';

import Row from '../../ui/Row';
import Heading from '../../ui/Heading';
import ButtonGroup from '../../ui/ButtonGroup';
import Button from '../../ui/Button';
import ButtonText from '../../ui/ButtonText';
import Spinner from '../../ui/Spinner';
import Checkbox from '../../ui/Checkbox';

import { useMoveBack } from '../../hooks/useMoveBack';
import { useCheckin } from './useCheckin';
import { useSettings } from '../settings/useSettings';
import toast from 'react-hot-toast';
import { formatCurrency } from '../../utils/helpers';

const Box = styled.div`
    /* Box */
    background-color: var(--color-grey-0);
    border: 1px solid var(--color-grey-100);
    border-radius: var(--border-radius-md);
    padding: 2.4rem 4rem;
`;

export default function CheckinBooking() {
    const [confirmedPaid, setConfirmedPaid] = useState(false);
    const [addBreakfast, setAddBreakfast] = useState();

    const { booking, isPending } = useBooking();
    const { checkin, isCheckingIn } = useCheckin();
    const { settings: { breakfast_price } = {}, isPending: isPendingSettings } = useSettings();

    const moveBack = useMoveBack();

    useEffect(
        function () {
            setConfirmedPaid(booking?.is_paid ?? false);
        },
        [booking?.is_paid]
    );

    if (isPending || isPendingSettings) return <Spinner />;

    const { id: bookingId, guests, total_price = 0, number_guests, has_breakfast, number_nights } = booking;
    const optionalBreakfastPrice = breakfast_price * number_guests * number_nights;

    function handleCheckin() {
        if (!confirmedPaid) return;

        const messages = {
            loading: 'Checked in...',
            success: 'Booking Checked in!',
        };

        if (addBreakfast)
            toast.promise(
                checkin({
                    bookingId,
                    breakfast: {
                        has_breakfast: true,
                        extra_price: optionalBreakfastPrice,
                        total_price: total_price + optionalBreakfastPrice,
                    },
                }),
                messages
            );
        else toast.promise(checkin({ bookingId }), messages);
    }

    return (
        <>
            <Row type="horizontal">
                <Heading as="h1">Check in booking #{bookingId}</Heading>
                <ButtonText onClick={moveBack}>&larr; Back</ButtonText>
            </Row>

            <BookingDataBox booking={booking} />

            {!has_breakfast && (
                <Box>
                    <Checkbox
                        id="breakfast"
                        checked={addBreakfast}
                        onChange={() => {
                            setAddBreakfast(addBreakfast => !addBreakfast);
                            setConfirmedPaid(false);
                        }}
                    >
                        Want to add breakfast for {formatCurrency(optionalBreakfastPrice)}?
                    </Checkbox>
                </Box>
            )}

            <Box>
                <Checkbox
                    id="confirm"
                    checked={confirmedPaid}
                    disabled={confirmedPaid || isCheckingIn}
                    onChange={() => setConfirmedPaid(confirmedPaid => !confirmedPaid)}
                >
                    I confirm that {guests.full_name} has paid the total amount of{' '}
                    {addBreakfast
                        ? `${formatCurrency(total_price + optionalBreakfastPrice)} (${formatCurrency(
                              total_price
                          )} + ${formatCurrency(breakfast_price)})`
                        : formatCurrency(total_price)}
                </Checkbox>
            </Box>

            <ButtonGroup>
                <Button disabled={!confirmedPaid || isCheckingIn} onClick={handleCheckin}>
                    Check in booking #{bookingId}
                </Button>

                <Button variation="secondary" onClick={moveBack}>
                    Back
                </Button>
            </ButtonGroup>
        </>
    );
}
