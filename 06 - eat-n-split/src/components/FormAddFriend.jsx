import { useState } from 'react';
import Button from './Button';

export default function FormAddFriend({ onAddFriend }) {
    const [name, setName] = useState('');
    const [image, setImage] = useState('https://i.pravatar.cc/48?u=');

    function handleSubmit(e) {
        e.preventDefault();

        if (!name || !image) return;

        const id = Math.round(Math.random() * 1000);

        const newFriend = {
            id,
            name,
            image: `${image}${id}`,
            balance: 0,
        };

        onAddFriend(newFriend);

        setName('');
        setImage('https://i.pravatar.cc/48?u=');
    }

    return (
        <form className="form-add-friend" onSubmit={handleSubmit}>
            <label>🧑‍🤝‍🧑 Friend Name</label>
            <input type="text" value={name} onChange={e => setName(e.target.value)} />

            <label>🖼️ Image URL</label>
            <input type="text" value={image} onChange={e => setImage(e.target.value)} />

            <Button>Submit</Button>
        </form>
    );
}
