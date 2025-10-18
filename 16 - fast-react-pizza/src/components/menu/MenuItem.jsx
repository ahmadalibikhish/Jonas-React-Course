import { useDispatch, useSelector } from 'react-redux';

import { formatCurrency } from '../../utilities/helpers';
import { addItem, getCurrentQuantityById } from '../../store/slices/cartSlice';
import DeleteCartItem from '../../components/cart/DeleteCartItem';
import Button from '../Button';
import UpdateItemQuantity from '../cart/UpdateItemQuantity';

export default function MenuItem({ pizza }) {
    const dispatch = useDispatch();

    const { id, name, unitPrice, ingredients, soldOut, imageUrl } = pizza;

    const currentQuantity = useSelector(getCurrentQuantityById(id));
    const isInCart = currentQuantity > 0;

    function handleAddToCart() {
        const newPizza = {
            pizzaId: id,
            name,
            quantity: 1,
            unitPrice,
            totalPrice: unitPrice,
        };

        dispatch(addItem(newPizza));
    }

    return (
        <li className="flex gap-4 py-2">
            <img src={imageUrl} alt={name} className={`h-24 ${soldOut ? 'opacity-70 grayscale' : ''}`} />

            <div className="flex grow flex-col pt-0.5">
                <p className="font-medium">{name}</p>
                <p className="text-sm capitalize italic text-stone-500">{ingredients.join(', ')}</p>

                <div className="mt-auto flex items-center justify-between">
                    {!soldOut ? (
                        <p className="text-sm">{formatCurrency(unitPrice)}</p>
                    ) : (
                        <p className="text-sm font-medium uppercase text-stone-500">Sold out</p>
                    )}

                    {!soldOut && !isInCart && (
                        <Button type="small" onClick={handleAddToCart}>
                            Add to cart
                        </Button>
                    )}

                    {isInCart && (
                        <div className="flex item-center gap-3 sm:gap-8">
                            <UpdateItemQuantity pizzaId={id} />
                            <DeleteCartItem pizzaId={id} />
                        </div>
                    )}
                </div>
            </div>
        </li>
    );
}
