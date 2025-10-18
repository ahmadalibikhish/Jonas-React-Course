import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { MapContainer, Marker, Popup, TileLayer, useMap, useMapEvents } from 'react-leaflet';

import { useGeolocation } from '../hooks/useGeolocation';
import { useUrlPosition } from '../hooks/useUrlPosition';
import { useCity } from '../contexts/CityContext';
import classes from './Map.module.css';
import Button from './Button';

export default function Map() {
    const { cities } = useCity();
    const [position, setPosition] = useState([51.505, -0.09]);
    const { isLoading: isLoadingPosition, position: geolocationPosition, getPosition } = useGeolocation();

    const [lat, lng] = useUrlPosition();

    useEffect(
        function () {
            if (lat && lng) setPosition([lat, lng]);
        },
        [lat, lng]
    );

    useEffect(
        function () {
            if (geolocationPosition) setPosition(geolocationPosition.lng, geolocationPosition.lat);
        },
        [geolocationPosition]
    );

    return (
        <div className={classes.mapContainer}>
            <MapContainer className={classes.map} center={position} zoom={6}>
                {!geolocationPosition && (
                    <Button type="position" onClick={getPosition}>
                        {isLoadingPosition ? 'Loading...' : 'Use your position'}
                    </Button>
                )}

                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png"
                />

                {cities.map(city => (
                    <MapMarker city={city} key={city.id} />
                ))}

                <ChangeCenter position={position} />
                <DetectClick />
            </MapContainer>
        </div>
    );
}

function MapMarker({ city }) {
    return (
        <Marker position={[city.position.lat, city.position.lng]}>
            <Popup>
                <span>{city.emoji}</span>

                <span>{city.cityName}</span>
            </Popup>
        </Marker>
    );
}

function ChangeCenter({ position }) {
    const map = useMap();

    map.setView(position);

    return;
}

function DetectClick() {
    const navigate = useNavigate();

    useMapEvents({
        click: e => navigate(`/app/form?lat=${e.latlng.lat}&lng=${e.latlng.lng}`),
    });
}
