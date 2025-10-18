import { useState } from 'react';

export default function Form({ onAddItem }) {
    const [quantity, setQuantity] = useState(1);
    const [description, setDescription] = useState('');

    function handleSubmit(e) {
        e.preventDefault();

        if (description.trim() === '') return;

        const newItem = {
            id: Date.now(),
            quantity,
            description,
            packed: false,
        };

        onAddItem(newItem);

        setQuantity(1);
        setDescription('');
    }

    return (
        <form className="add-form" onSubmit={handleSubmit}>
            <h3>What do you need for your 😍 trip ?</h3>

            <select value={quantity} onChange={e => setQuantity(Number(e.target.value))}>
                {Array.from({ length: 20 }, (_, i) => i + 1).map(num => (
                    <option key={num} value={num}>
                        {num}
                    </option>
                ))}
            </select>

            <input
                type="text"
                placeholder="Item..."
                value={description}
                onChange={e => setDescription(e.target.value)}
            />

            <button>Add</button>
        </form>
    );
}

function Test() {
    const randomNumber = 5;
    function handleClick() {}

    <button onChange={() => handleClick(randomNumber)} />;
}
