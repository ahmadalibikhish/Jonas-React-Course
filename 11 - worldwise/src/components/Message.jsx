import classes from './Message.module.css';

function Message({ message }) {
    return (
        <p className={classes.message}>
            <span role="img">👋</span> {message}
        </p>
    );
}

export default Message;
