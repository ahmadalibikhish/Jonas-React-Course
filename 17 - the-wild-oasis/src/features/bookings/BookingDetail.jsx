import styled from 'styled-components';

import BookingDataBox from './BookingDataBox';
import Row from '../../ui/Row';
import Heading from '../../ui/Heading';
import Tag from '../../ui/Tag';
import ButtonGroup from '../../ui/ButtonGroup';
import Button from '../../ui/Button';
import ButtonText from '../../ui/ButtonText';
import Modal from '../../ui/Modal';
import Empty from '../../ui/Empty';

import { useMoveBack } from '../../hooks/useMoveBack';
import { useBooking } from './useBooking';
import Spinner from '../../ui/Spinner';
import { useNavigate } from 'react-router';
import { useCheckout } from '../check-in-out/useCheckiout';
import toast from 'react-hot-toast';
import { HiArrowUpOnSquare } from 'react-icons/hi2';
import ConfirmDelete from '../../ui/ConfirmDelete';
import { useDeleteBooking } from './useDeleteBooking';

const HeadingGroup = styled.div`
    display: flex;
    gap: 2.4rem;
    align-items: center;
`;

export default function BookingDetail() {
    const { booking, isPending } = useBooking();
    const { checkout, isCheckingOut } = useCheckout();
    const { deleteBooking, isDeleteBooking } = useDeleteBooking();

    const navigate = useNavigate();
    const moveBack = useMoveBack();

    if (isPending) return <Spinner />;
    if (!booking) return <Empty resourceName="Booking" />;

    const { id: bookingId, status } = booking;

    const statusToTagName = {
        unconfirmed: 'blue',
        'checked-in': 'green',
        'checked-out': 'silver',
    };

    function handleCheckout() {
        toast.promise(checkout(bookingId), {
            loading: 'Checking out...',
            success: 'Booking Checked out!',
        });
    }

    function handleDelete() {
        toast.promise(deleteBooking(bookingId), {
            loading: 'Deleting...',
            success() {
                navigate('/bookings');

                return 'Booking Deleted!';
            },
        });
    }

    return (
        <>
            <Row type="horizontal">
                <HeadingGroup>
                    <Heading as="h1">Booking #{bookingId}</Heading>
                    <Tag type={statusToTagName[status]}>{status.replace('-', ' ')}</Tag>
                </HeadingGroup>

                <ButtonText onClick={moveBack}>&larr; Back</ButtonText>
            </Row>

            <BookingDataBox booking={booking} />

            <ButtonGroup>
                {status === 'unconfirmed' && (
                    <Button onClick={() => navigate(`/checkin/${bookingId}`)}>Check in</Button>
                )}

                {status === 'checked-in' && (
                    <Button icon={<HiArrowUpOnSquare />} disabled={isCheckingOut} onClick={handleCheckout}>
                        Check out
                    </Button>
                )}

                <Modal>
                    <Modal.Open opens="delete">
                        <Button variation="danger">Delete</Button>
                    </Modal.Open>

                    <Modal.Window name="delete">
                        <ConfirmDelete
                            resourceName="booking"
                            disabled={isDeleteBooking}
                            onConfirm={handleDelete}
                        />
                    </Modal.Window>
                </Modal>

                <Button variation="secondary" onClick={moveBack}>
                    Back
                </Button>
            </ButtonGroup>
        </>
    );
}
