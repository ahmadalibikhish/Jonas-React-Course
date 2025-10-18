import { useState } from 'react';
import Button from './Button';

export default function FormSplitBill({ selectedFriend, onSplitBill }) {
    const [bill, setBill] = useState(0);
    const [payedByUser, setPayedByUser] = useState(0);
    const [payer, setPayer] = useState('user');

    const payedByFriend = bill - payedByUser;

    function handleSubmit(e) {
        e.preventDefault();

        if (!bill || !payedByUser) return;

        onSplitBill(payer === 'user' ? -payedByUser : payedByFriend);
    }

    function handlePayedByUser(e) {
        const value = Number(e.target.value);

        if (value <= bill) setPayedByUser(value);
    }

    return (
        <form className="form-split-bill" onSubmit={handleSubmit}>
            <h2>Split a bill with {selectedFriend.name}</h2>

            <label>💰 Bill value</label>
            <input type="text" value={bill} onChange={e => setBill(Number(e.target.value))} />

            <label>🧍 Your expense</label>
            <input type="text" value={payedByUser} onChange={e => handlePayedByUser(e)} />

            <label>🧑‍🤝‍🧑 {selectedFriend.name}'s expense</label>
            <input type="text" value={payedByFriend} disabled />

            <label>🤑Who is paying the bill?</label>
            <select value={payer} onChange={e => setPayer(e.target.value)}>
                <option value="user">You</option>
                <option value="friend">{selectedFriend.name}</option>
            </select>

            <Button>Split bill</Button>
        </form>
    );
}
