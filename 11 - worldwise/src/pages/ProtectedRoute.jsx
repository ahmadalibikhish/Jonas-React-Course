import { useEffect } from 'react';
import { useNavigate } from 'react-router';

import { useAuth } from '../contexts/AuthContext';

export default function ProtectedRoute({ children }) {
    const { isAuth } = useAuth();

    const navigate = useNavigate();

    useEffect(
        function () {
            if (!isAuth) navigate('/', { replace: true });
        },
        [isAuth, navigate]
    );

    return isAuth ? children : null;
}
