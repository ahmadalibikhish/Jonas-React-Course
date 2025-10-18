import { useEffect, useState } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

import { useUrlPosition } from '../hooks/useUrlPosition';
import Button from './Button';
import BackButton from './BackButton';
import Spinner from './Spinner';
import Message from './Message';
import classes from './Form.module.css';
import { useCity } from '../contexts/CityContext';
import { useNavigate } from 'react-router';

function Form() {
    const { isLoading: isLoadingContext, createCity } = useCity();

    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const [cityName, setCityName] = useState('');
    const [country, setCountry] = useState('');
    const [date, setDate] = useState(new Date());
    const [notes, setNotes] = useState('');

    const [lat, lng] = useUrlPosition();

    const navigate = useNavigate();

    useEffect(
        function () {
            async function fetchCityData() {
                try {
                    setIsLoading(true);
                    setError('');

                    const res = await fetch(
                        `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lng}`
                    );
                    const data = await res.json();

                    if (!data.countryCode)
                        throw new Error("That doesn't seem to be a city. Click somewhere else");

                    setCityName(data.city || '');
                    setCountry(data.countryName);
                } catch (err) {
                    setError(err.message);
                } finally {
                    setIsLoading(false);
                }
            }

            if (lat && lng) fetchCityData();
        },
        [lat, lng]
    );

    async function handleAddCity(e) {
        e.preventDefault();

        if (!cityName || !date) return;

        const newCity = {
            cityName,
            country,
            date,
            notes,
            position: { lat, lng },
        };

        await createCity(newCity);
        navigate('/app/cities');
    }

    if (isLoading) return <Spinner />;

    if (!lat && !lng) return <Message message="Start by clicking somewhere on the map" />;
    if (error) return <Message message={error} />;

    return (
        <form
            className={`${classes.form} ${isLoadingContext ? classes.loading : ''}`}
            onSubmit={handleAddCity}
        >
            <div className={classes.row}>
                <label htmlFor="cityName">City name</label>
                <input id="cityName" value={cityName} onChange={e => setCityName(e.target.value)} />
                {/* <span className={classes.flag}>{emoji}</span> */}
            </div>

            <div className={classes.row}>
                <label htmlFor="date">When did you go to {cityName}?</label>
                {/* <input id="date" onChange={e => setDate(e.target.value)} value={date} /> */}
                <DatePicker
                    id="date"
                    selected={date}
                    onChange={date => setDate(date)}
                    dateFormat="dd/MM/yyyy"
                />
            </div>

            <div className={classes.row}>
                <label htmlFor="notes">Notes about your trip to {cityName}</label>
                <textarea id="notes" value={notes} onChange={e => setNotes(e.target.value)} />
            </div>

            <div className={classes.buttons}>
                <Button>Add</Button>

                <BackButton />
            </div>
        </form>
    );
}

export default Form;
