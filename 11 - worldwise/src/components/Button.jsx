import classes from './Button.module.css';

export default function Button({ type = 'primary', children, onClick }) {
    return (
        <button className={`${classes.btn} ${classes[type]}`} onClick={onClick}>
            {children}
        </button>
    );
}
