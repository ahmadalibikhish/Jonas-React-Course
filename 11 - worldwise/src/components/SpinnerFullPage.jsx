import Spinner from './Spinner';
import classes from './SpinnerFullPage.module.css';

function SpinnerFullPage() {
    return (
        <div className={classes.spinnerFullpage}>
            <Spinner />
        </div>
    );
}

export default SpinnerFullPage;
