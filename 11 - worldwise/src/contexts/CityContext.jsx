import { createContext, useCallback, useContext, useEffect, useMemo, useReducer } from 'react';

const BASE_URL = 'http://localhost:8000';

const CityContext = createContext();

const initialState = {
    cities: [],
    isLoading: false,
    error: '',
    city: {},
};

function reducer(state, action) {
    switch (action.type) {
        case 'loading':
            return { ...state, isLoading: true };

        case 'rejected':
            return { ...state, isLoading: false, error: action.payload };

        case 'cities/loaded':
            return { ...state, isLoading: false, cities: action.payload };

        case 'city/loaded':
            return { ...state, isLoading: false, city: action.payload };

        case 'city/created':
            return {
                ...state,
                isLoading: false,
                cities: [...state.cities, action.payload],
                city: action.payload,
            };

        case 'city/deleted':
            return {
                ...state,
                isLoading: false,
                cities: state.cities.filter(city => city.id !== action.payload),
            };

        default:
            throw new Error('Unknown action');
    }
}

export function CityProvider({ children }) {
    const [{ cities, isLoading, error, city }, dispatch] = useReducer(reducer, initialState);

    useEffect(function () {
        async function fetchCities() {
            dispatch({ type: 'loading' });

            try {
                const res = await fetch(`${BASE_URL}/cities`);
                const data = await res.json();

                dispatch({ type: 'cities/loaded', payload: data });
            } catch (err) {
                dispatch({ type: 'rejected', payload: err.message });
            }
        }

        fetchCities();
    }, []);

    const fetchCity = useCallback(
        async function fetchCity(id) {
            if (Number(id) === city.id) return;

            dispatch({ type: 'loading' });

            try {
                const res = await fetch(`${BASE_URL}/cities/${id}`);
                const data = await res.json();

                dispatch({ type: 'city/loaded', payload: data });
            } catch (err) {
                dispatch({ type: 'rejected', payload: err.message });
            }
        },
        [city.id]
    );

    async function createCity(newCity) {
        dispatch({ type: 'loading' });

        try {
            const res = await fetch(`${BASE_URL}/cities`, {
                method: 'POST',
                headers: {
                    contentType: 'application/json',
                },
                body: JSON.stringify(newCity),
            });

            const data = await res.json();

            dispatch({ type: 'city/created', payload: data });
        } catch (err) {
            dispatch({ type: 'rejected', payload: err.message });
        }
    }

    async function deleteCity(id) {
        dispatch({ type: 'loading' });

        try {
            await fetch(`${BASE_URL}/cities/${id}`, {
                method: 'DELETE',
            });

            dispatch({ type: 'city/deleted', payload: id });
        } catch (err) {
            dispatch({ type: 'rejected', payload: err.message });
        }
    }

    return (
        <CityContext.Provider value={{ cities, isLoading, error, city, fetchCity, createCity, deleteCity }}>
            {children}
        </CityContext.Provider>
    );
}

export function useCity() {
    const context = useContext(CityContext);

    if (context === undefined) throw new Error('Context used outside of provider!');

    return context;
}
