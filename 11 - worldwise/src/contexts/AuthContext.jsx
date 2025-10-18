import { createContext, useContext, useReducer } from 'react';

const AuthContext = createContext();

const USER = {
    name: 'Jack',
    email: 'jack@example.com',
    password: 'qwerty',
    avatar: 'https://i.pravatar.cc/100?u=zz',
};

const initialState = {
    user: null,
    isAuth: false,
};

function reducer(state, action) {
    switch (action.type) {
        case 'login':
            return { ...state, user: action.payload, isAuth: true };

        case 'logout':
            return { ...state, user: null, isAuth: false };

        default:
            throw new Error('Unknown action!');
    }
}

export function AuthProvider({ children }) {
    const [{ user, isAuth }, dispatch] = useReducer(reducer, initialState);

    function login(email, password) {
        if (email === USER.email && password === USER.password) dispatch({ type: 'login', payload: USER });
    }

    function logout() {
        dispatch({ type: 'logout' });
    }

    return <AuthContext.Provider value={{ user, isAuth, login, logout }}>{children}</AuthContext.Provider>;
}

export function useAuth() {
    const context = useContext(AuthContext);

    if (context === undefined) throw new Error('Context used was used outside of provider!');

    return context;
}
