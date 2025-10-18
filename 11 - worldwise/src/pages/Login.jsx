import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';

import { useAuth } from '../contexts/AuthContext';
import PageNav from '../components/PageNav';
import Button from '../components/Button';
import classes from './Login.module.css';

export default function Login() {
    const { isAuth, login } = useAuth();

    const [email, setEmail] = useState('jack@example.com');
    const [password, setPassword] = useState('qwerty');

    const navigate = useNavigate();

    useEffect(
        function () {
            if (isAuth) navigate('/app', { replace: true });
        },
        [isAuth, navigate]
    );

    function handleSubmit(e) {
        e.preventDefault();

        if (!email || !password) return;

        login(email, password);

        navigate('/app');
    }

    return (
        <main className={classes.login}>
            <PageNav />

            <form className={classes.form} onSubmit={handleSubmit}>
                <div className={classes.row}>
                    <label htmlFor="email">Email address</label>
                    <input type="email" id="email" onChange={e => setEmail(e.target.value)} value={email} />
                </div>

                <div className={classes.row}>
                    <label htmlFor="password">Password</label>

                    <input
                        type="password"
                        id="password"
                        onChange={e => setPassword(e.target.value)}
                        value={password}
                    />
                </div>

                <div>
                    <Button type="primary">Login</Button>
                </div>
            </form>
        </main>
    );
}

/*
CHALLENGE

1) Add `AuthProvider` to `App.jsx`
2) In the `Login.jsx` page, call `login()` from context
3) Inside an effect, check whether `isAuthenticated === true`. If so, programatically navigate to `/app`
4) In `User.js`, read and display logged in user from context (`user` object). Then include this component in `AppLayout.js`
5) Handle logout button by calling `logout()` and navigating back to `/`
*/
