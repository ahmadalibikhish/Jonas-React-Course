import { useEffect, useState } from 'react';
import Loader from './components/Loader';
import Weather from './components/Weather';

import { convertToFlag } from './utilities/helpers';

export default function App() {
    const [location, setLocation] = useState('birjand');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const [displayLocation, setDisplayLocation] = useState('');
    const [weather, setWeather] = useState({});

    useEffect(
        function () {
            async function fetchWeather() {
                try {
                    setIsLoading(true);
                    setError('');

                    const geoRes = await fetch(
                        `https://geocoding-api.open-meteo.com/v1/search?name=${location}`
                    );
                    const geoData = await geoRes.json();

                    if (!geoData.results) throw new Error('Location not found!');

                    const { latitude, longitude, timezone, name, country_code } = geoData.results.at(0);

                    setDisplayLocation(`${name} ${convertToFlag(country_code)}`);

                    const weatherRes = await fetch(
                        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&timezone=${timezone}&daily=weathercode,temperature_2m_max,temperature_2m_min`
                    );
                    const weatherData = await weatherRes.json();

                    setWeather(weatherData.daily);
                } catch (err) {
                    setError(err.message);
                } finally {
                    setIsLoading(false);
                }
            }

            const timeout = setTimeout(fetchWeather, 800);

            return () => clearTimeout(timeout);
        },
        [location]
    );

    return (
        <div className="app">
            <h1>Classy Weather</h1>

            <div>
                <input
                    type="text"
                    placeholder="Search from location..."
                    value={location}
                    onChange={e => setLocation(e.target.value)}
                />
            </div>

            {isLoading && <Loader />}
            {error && <p>{error}</p>}
            {!isLoading && !error && weather.weathercode && (
                <Weather weather={weather} location={displayLocation} />
            )}
        </div>
    );
}
