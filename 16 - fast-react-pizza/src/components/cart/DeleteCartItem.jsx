import { useDispatch } from 'react-redux';

import { deleteItem } from '../../store/slices/cartSlice';
import Button from '../Button';

export default function DeleteCartItem({ pizzaId }) {
    const dispatch = useDispatch();

    function handleDeleteItem() {
        dispatch(deleteItem(pizzaId));
    }
    return (
        <Button type="small" onClick={handleDeleteItem}>
            Delete
        </Button>
    );
}
