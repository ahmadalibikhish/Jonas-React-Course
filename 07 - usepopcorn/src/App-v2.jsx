import { useEffect, useState } from 'react';
import NavBar from './components/NavBar/NavBar';
import Main from './components/Main/Main';
import Search from './components/NavBar/Search';
import NumResults from './components/NavBar/NumResults';
import Box from './components/Main/Box';
import MovieList from './components/Main/MovieList';
import WatchedSummary from './components/Main/WatchedSummary';
import WatchedList from './components/Main/WatchedList';
import Loader from './components/Main/Loader';
import ErrorMessage from './components/Main/ErrorMessage';
import MovieDetails from './components/Main/MovieDetails';

const KEY = 'b50dc352';

export default function App() {
    const [query, setQuery] = useState('avengers');

    const [movies, setMovies] = useState([]);
    const [watched, setWatched] = useState([]);

    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const [selectedId, setSelectedId] = useState(null);

    function handleSelectMovie(id) {
        setSelectedId(selectedId => (selectedId === id ? null : id));
    }

    function handleCloseMovie() {
        setSelectedId(null);
    }

    function handleAddWatch(movie) {
        setWatched(watched => [...watched, movie]);
    }

    function handleDeleteWatch(id) {
        setWatched(watched => watched.filter(watchMovie => watchMovie.imdbID !== id));
    }

    useEffect(
        function () {
            async function fetchMovies() {
                try {
                    setIsLoading(true);
                    setError('');
                    handleCloseMovie();

                    const res = await fetch(`http://www.omdbapi.com/?apikey=${KEY}&s=${query}`);
                    if (!res.ok) throw new Error('Something went wrong with fetching movies!');

                    const data = await res.json();
                    if (data.Response === 'False') throw new Error('Movie not found!');

                    setMovies(data.Search);
                } catch (err) {
                    setError(err.message);
                } finally {
                    setIsLoading(false);
                }
            }

            if (query.length < 3) {
                setMovies([]);
                setError('');

                return;
            }

            const timeout = setTimeout(fetchMovies, 1000);

            return () => clearTimeout(timeout);
        },
        [query]
    );

    return (
        <>
            <NavBar>
                <Search query={query} setQuery={setQuery} />

                <NumResults movies={movies} />
            </NavBar>

            <Main>
                <Box>
                    {isLoading && <Loader />}
                    {error && <ErrorMessage message={error} />}
                    {!isLoading && !error && <MovieList movies={movies} onSelectMovie={handleSelectMovie} />}
                </Box>

                <Box>
                    {selectedId ? (
                        <MovieDetails
                            selectedId={selectedId}
                            onCloseMovie={handleCloseMovie}
                            onAddWatch={handleAddWatch}
                            watched={watched}
                        />
                    ) : (
                        <>
                            <WatchedSummary watched={watched} />

                            <WatchedList watched={watched} onDeleteWatch={handleDeleteWatch} />
                        </>
                    )}
                </Box>
            </Main>
        </>
    );
}
