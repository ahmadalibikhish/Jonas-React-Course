import { NavLink } from 'react-router';

import Logo from '../components/Logo';
import classes from './PageNav.module.css';

export default function PageNav() {
    return (
        <nav className={classes.nav}>
            <Logo />

            <ul>
                <li>
                    <NavLink to="/pricing">Pricing</NavLink>
                </li>

                <li>
                    <NavLink to="/product">Product</NavLink>
                </li>

                <li>
                    <NavLink to="/login" className={classes.ctaLink}>
                        Login
                    </NavLink>
                </li>
            </ul>
        </nav>
    );
}
