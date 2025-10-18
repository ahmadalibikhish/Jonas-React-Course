import { useEffect } from 'react';
import { useParams } from 'react-router';

import classes from './City.module.css';
import { useCity } from '../contexts/CityContext';
import Spinner from './Spinner';
import BackButton from './BackButton';

const formatDate = date =>
    new Intl.DateTimeFormat('en', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        weekday: 'long',
    }).format(new Date(date));

export default function City() {
    const { id } = useParams();

    const { city, isLoading, fetchCity } = useCity();

    useEffect(
        function () {
            fetchCity(id);
        },
        [id, fetchCity]
    );

    if (!city) return;

    if (isLoading) return <Spinner />;

    const { cityName, emoji, date, notes } = city;

    return (
        <div className={classes.city}>
            <div className={classes.row}>
                <h6>City name</h6>
                <h3>
                    <span>{emoji}</span> {cityName}
                </h3>
            </div>

            <div className={classes.row}>
                <h6>You went to {cityName} on</h6>
                <p>{formatDate(date || null)}</p>
            </div>

            {notes && (
                <div className={classes.row}>
                    <h6>Your notes</h6>
                    <p>{notes}</p>
                </div>
            )}

            <div className={classes.row}>
                <h6>Learn more</h6>
                <a href={`https://en.wikipedia.org/wiki/${cityName}`} target="_blank" rel="noreferrer">
                    Check out {cityName} on Wikipedia &rarr;
                </a>
            </div>

            <div>
                <BackButton />
            </div>
        </div>
    );
}
