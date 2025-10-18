import WatchedMovie from './WatchedMovie';

export default function WatchedList({ watched, onDeleteWatch }) {
    return (
        <ul className="list">
            {watched.map(movie => (
                <WatchedMovie movie={movie} onDeleteWatch={onDeleteWatch} key={movie.imdbID} />
            ))}
        </ul>
    );
}
