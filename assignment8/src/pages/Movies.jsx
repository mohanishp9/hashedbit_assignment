import { Link } from "react-router-dom";
import movies from "../data/movies";


const Movies = () => {
  return (
    <div className="page">
      <h2>Movies</h2>

      <div className="movie-grid">
        {movies.map((movie) => (
          <Link
            key={movie.id}
            to={`/movie/${movie.id}`}
            style={{ textDecoration: "none", color: "inherit" }}
          >
            <div className="movie-card">
              <img src={movie.image} alt={movie.title} />
              <p>{movie.title}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Movies;
