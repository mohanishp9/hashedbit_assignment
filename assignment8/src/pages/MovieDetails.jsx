import { useParams, useNavigate } from "react-router-dom";
import movies from "../data/movies";

const MovieDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const movie = movies.find((m) => m.id === Number(id));

  if (!movie) {
    return <div className="page">Movie Not Found</div>;
  }

  return (
    <div className="page">
      <h2>Movie Details</h2>

      <div className="movie-card" style={{ maxWidth: "300px", margin: "auto" }}>
        <img src={movie.image} alt={movie.title} />
        <h3>{movie.title}</h3>
      </div>

      <div style={{ textAlign: "center", marginTop: "20px" }}>
        <button onClick={() => navigate("/book")}>
          Book Seat
        </button>
      </div>
    </div>
  );
};

export default MovieDetails;
