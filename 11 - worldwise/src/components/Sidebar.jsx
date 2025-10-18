import { Outlet } from 'react-router';

import Logo from '../components/Logo';
import AppNav from './AppNav';
import classes from './Sidebar.module.css';

export default function Sidebar() {
    return (
        <div className={classes.sidebar}>
            <Logo />
            <AppNav />

            <Outlet />

            <footer className={classes.footer}>
                <p className={classes.copyright}>
                    &copy; Copyright {new Date().getFullYear()} by WorldWise Inc.
                </p>
            </footer>
        </div>
    );
}
