import styled from 'styled-components';
import { HiPencil, HiSquare2Stack, HiTrash } from 'react-icons/hi2';

import CreateCabinForm from './CreateCabinForm';
import Modal from '../../ui/Modal';
import ConfirmDelete from '../../ui/ConfirmDelete';
import { useDeleteCabin } from './useDeleteCabin';
import { useUpsertCabin } from './useUpsertCabin';
import { formatCurrency, toaster } from '../../utils/helpers';
import Table from '../../ui/Table';

const Img = styled.img`
    display: block;
    width: 6.4rem;
    aspect-ratio: 3 / 2;
    object-fit: cover;
    object-position: center;
    transform: scale(1.5) translateX(-7px);
`;

const Cabin = styled.div`
    font-size: 1.6rem;
    font-weight: 600;
    color: var(--color-grey-600);
    font-family: 'Sono';
`;

const Price = styled.div`
    font-family: 'Sono';
    font-weight: 600;
`;

const Discount = styled.div`
    font-family: 'Sono';
    font-weight: 500;
    color: var(--color-green-700);
`;

export default function CabinRow({ cabin }) {
    const { id, name, image, max_capacity, regular_price, discount, description } = cabin;

    const { upsert, isUpserting } = useUpsertCabin();
    const { deleteCabin, isDeleting } = useDeleteCabin();

    function handleDuplicate() {
        const duplicateCabin = {
            name: `Copy of ${name}`,
            image,
            max_capacity,
            regular_price,
            discount,
            description,
        };

        toaster(upsert({ data: duplicateCabin }), {
            loading: 'Duplicating...',
            success: 'Cabin Duplicated!',
        });
    }

    function handleDelete() {
        toaster(deleteCabin(id), {
            loading: 'Deleting...',
            success: 'Cabin Deleted!',
        });
    }

    return (
        <Table.Row>
            <Img src={image} alt={name} />
            <Cabin>{name}</Cabin>

            <div>Fits up to {max_capacity} guests</div>

            <Price>{formatCurrency(regular_price)}</Price>
            <Discount>{discount ? formatCurrency(discount) : <span>&mdash;</span>}</Discount>

            <div>
                <button disabled={isUpserting} onClick={handleDuplicate}>
                    <HiSquare2Stack />
                </button>

                <Modal>
                    <Modal.Open opens="cabin-edit">
                        <button>
                            <HiPencil />
                        </button>
                    </Modal.Open>

                    <Modal.Window name="cabin-edit">
                        <CreateCabinForm cabinToEdit={cabin} />
                    </Modal.Window>
                </Modal>

                <Modal>
                    <Modal.Open opens="cabin-delete">
                        <button>
                            <HiTrash />
                        </button>
                    </Modal.Open>

                    <Modal.Window name="cabin-delete">
                        <ConfirmDelete resourceName="Cabin" disabled={isDeleting} onConfirm={handleDelete} />
                    </Modal.Window>
                </Modal>
            </div>
        </Table.Row>
    );
}
