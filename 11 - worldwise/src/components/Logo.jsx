import { Link } from 'react-router';

import classes from './Logo.module.css';

export default function Logo() {
    return (
        <Link to="/">
            <img src="/images/logo.png" alt="WorldWise logo" className={classes.logo} />
        </Link>
    );
}
