import { NavLink } from 'react-router';
import classes from './AppNav.module.css';

export default function AppNav() {
    return (
        <nav className={classes.nav}>
            <ul>
                <li>
                    <NavLink to="/app/cities">Cities</NavLink>
                </li>

                <li>
                    <NavLink to="/app/countries">Countries</NavLink>
                </li>
            </ul>
        </nav>
    );
}
