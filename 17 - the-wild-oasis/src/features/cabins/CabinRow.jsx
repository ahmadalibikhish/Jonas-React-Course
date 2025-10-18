import styled from 'styled-components';
import { HiPencil, HiSquare2Stack, HiTrash } from 'react-icons/hi2';

import CreateCabinForm from './CreateCabinForm';
import Modal from '../../ui/Modal';
import ConfirmDelete from '../../ui/ConfirmDelete';
import { useDeleteCabin } from './useDeleteCabin';
import { useUpsertCabin } from './useUpsertCabin';
import { formatCurrency, toaster } from '../../utils/helpers';
import Table from '../../ui/Table';
import Menus from '../../ui/Menus';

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
                <Modal>
                    <Menus.Menu>
                        <Menus.Toggle id={id} />

                        <Menus.List id={id}>
                            <Menus.Button icon={<HiSquare2Stack />} onClick={handleDuplicate}>
                                Duplicate
                            </Menus.Button>

                            <Modal.Open opens="cabin-edit">
                                <Menus.Button icon={<HiPencil />}>Edit</Menus.Button>
                            </Modal.Open>

                            <Modal.Open opens="cabin-delete">
                                <Menus.Button icon={<HiTrash />}>Delete</Menus.Button>
                            </Modal.Open>
                        </Menus.List>

                        <Modal.Window name="cabin-edit">
                            <CreateCabinForm cabinToEdit={cabin} />
                        </Modal.Window>

                        <Modal.Window name="cabin-delete">
                            <ConfirmDelete
                                resourceName="Cabin"
                                disabled={isDeleting}
                                onConfirm={handleDelete}
                            />
                        </Modal.Window>
                    </Menus.Menu>
                </Modal>
            </div>
        </Table.Row>
    );
}
