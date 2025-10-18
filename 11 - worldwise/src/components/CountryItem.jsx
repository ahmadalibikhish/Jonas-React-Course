import classes from './CountryItem.module.css';

function CountryItem({ country }) {
    return (
        <li className={classes.countryItem}>
            <span>{country.emoji}</span>
            <span>{country.country}</span>
        </li>
    );
}

export default CountryItem;
