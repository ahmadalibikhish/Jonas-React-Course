'use client';

import { createContext, useContext, useState } from 'react';

const initialRange = { from: null, to: null };

const ReservationContext = createContext();

export default function ReservationProvider({ children }) {
    const [range, setRange] = useState(initialRange);

    function resetRange() {
        setRange(initialRange);
    }

    return (
        <ReservationContext.Provider value={{ range, setRange, resetRange }}>
            {children}
        </ReservationContext.Provider>
    );
}

export function useReservation() {
    const context = useContext(ReservationContext);

    if (context === undefined) throw new Error('Context was used outside of provider!');

    return context;
}
