import { useEffect, useRef, useState } from 'react';
import StarRating from './StarRating';
import Loader from './Loader';
import ErrorMessage from './ErrorMessage';
import { useKey } from '../../hooks/useKey';

const KEY = 'b50dc352';

export default function MovieDetails({ selectedId, watched, onCloseMovie, onAddWatch }) {
    const [movie, setMovie] = useState({});
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const [userRating, setUserRating] = useState('');

    const userRatingCount = useRef(0);

    const {
        Title: title,
        Year: year,
        Poster: poster,
        Runtime: runtime,
        imdbRating,
        Plot: plot,
        Released: released,
        Actors: actors,
        Director: director,
        Genre: genre,
    } = movie;

    const watchedUserMovie = watched.find(watchMovie => watchMovie.imdbID === selectedId);

    useKey('Escape', onCloseMovie);

    function handleAdd() {
        const newWatchedMovie = {
            imdbID: selectedId,
            title,
            year,
            poster,
            imdbRating: Number(imdbRating),
            runtime: Number(runtime.split(' ').at(0)),
            userRating,
            userRatingCount: userRatingCount.current,
        };

        onAddWatch(newWatchedMovie);
        onCloseMovie();
    }

    function handleUserRating(rate) {
        userRatingCount.current++;

        setUserRating(rate);
    }

    useEffect(
        function () {
            async function fetchMovie() {
                try {
                    setIsLoading(true);

                    const res = await fetch(`http://www.omdbapi.com/?apikey=${KEY}&i=${selectedId}`);
                    if (!res.ok) throw new Error('Movie not found!');

                    const data = await res.json();

                    setMovie(data);
                } catch (err) {
                    setError(err.message);
                } finally {
                    setIsLoading(false);
                }
            }

            fetchMovie();
        },
        [selectedId]
    );

    useEffect(
        function () {
            if (!title) return;

            document.title = `Movie | ${title}`;

            return () => (document.title = 'usePopcorn');
        },
        [title]
    );

    if (!title) return <Loader />;

    return (
        <div className="details">
            {isLoading && <Loader />}
            {error && <ErrorMessage />}

            {!isLoading && !error && (
                <>
                    <header>
                        <button className="btn-back" onClick={onCloseMovie}>
                            &larr;
                        </button>

                        <img src={poster} alt={`Poster of ${title} movie`} />

                        <div className="details-overview">
                            <h2>{title}</h2>
                            <p>{released}</p>

                            <p>{genre}</p>

                            <p>
                                <span>⭐</span>
                                {imdbRating} IMDb rating
                            </p>
                        </div>
                    </header>

                    <section>
                        <div className="rating">
                            {watchedUserMovie?.imdbID ? (
                                <p>You rated this movie {watchedUserMovie.userRating} ⭐</p>
                            ) : (
                                <>
                                    <StarRating
                                        maxRating={10}
                                        defaultRating={userRating}
                                        onSetRating={handleUserRating}
                                    />

                                    {userRating && (
                                        <button className="btn-add" onClick={handleAdd}>
                                            + Add to list
                                        </button>
                                    )}
                                </>
                            )}
                        </div>

                        <p>
                            <em>{plot}</em>
                        </p>

                        <p>Starring {actors}</p>
                        <p>Directed by {director}</p>
                    </section>
                </>
            )}
        </div>
    );
}
