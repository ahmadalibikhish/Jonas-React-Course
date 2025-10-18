import { useDispatch, useSelector } from 'react-redux';
import Button from '../Button';
import {
    decreaseItemQuantity,
    getCurrentQuantityById,
    increaseItemQuantity,
} from '../../store/slices/cartSlice';

export default function UpdateItemQuantity({ pizzaId }) {
    const currentQuantity = useSelector(getCurrentQuantityById(pizzaId));

    const dispatch = useDispatch();

    return (
        <div className="flex gap-2 items-center md:gap-3">
            <Button type="round" onClick={() => dispatch(decreaseItemQuantity(pizzaId))}>
                -
            </Button>

            <span className="text-sm font-medium">{currentQuantity}</span>

            <Button type="round" onClick={() => dispatch(increaseItemQuantity(pizzaId))}>
                +
            </Button>
        </div>
    );
}
