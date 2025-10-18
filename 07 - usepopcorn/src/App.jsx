import { useState } from 'react';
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
import { useMovies } from './hooks/useMovies';
import { useLocalStorage } from './hooks/useLocalStorage';

export default function App() {
    const [query, setQuery] = useState('avengers');
    const [watched, setWatched] = useLocalStorage([], 'watched');
    const [selectedId, setSelectedId] = useState(null);

    const { movies, isLoading, error } = useMovies(query, handleCloseMovie);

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
