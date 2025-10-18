import { Link } from 'react-router';

import classes from './CityItem.module.css';
import { useCity } from '../contexts/CityContext';

const formatDate = date =>
    new Intl.DateTimeFormat('en', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        weekday: 'long',
    }).format(new Date(date));

export default function CityItem({ city }) {
    const { city: currentCity, deleteCity } = useCity();

    const {
        id,
        cityName,
        emoji,
        date,
        position: { lat, lng },
    } = city;

    function handleDeleteCity(e) {
        e.preventDefault();

        deleteCity(id);
    }

    return (
        <li>
            <Link
                to={`/app/cities/${id}?lat=${lat}&lng=${lng}`}
                className={`${classes.cityItem} ${
                    currentCity.id === city.id ? classes['cityItem--active'] : ''
                }`}
            >
                <span className={classes.emoji}>{emoji}</span>
                <h3 className={classes.name}>{cityName}</h3>
                <time className={classes.date}>({formatDate(date)})</time>

                <button className={classes.deleteBtn} onClick={handleDeleteCity}>
                    &times;
                </button>
            </Link>
        </li>
    );
}
