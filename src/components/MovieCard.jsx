import { Link } from "react-router-dom";
import { useFavorites } from "../context/FavoritesContext";

function MovieCard({ movie }) {
  const { addFavorite, removeFavorite, isFavorite } = useFavorites();

  const favorite = isFavorite(movie.id);

  const image = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : "https://via.placeholder.com/500x750?text=No+Image";

  const handleFavorite = (e) => {
    e.preventDefault();

    if (favorite) {
      removeFavorite(movie.id);
    } else {
      addFavorite(movie);
    }
  };

  return (
    <Link to={`/movie/${movie.id}`}>
      <div className="relative bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:shadow-red-500/30 hover:scale-105 transition-all duration-300">

        {/* Favorite Button */}
        <button
          onClick={handleFavorite}
          className="absolute top-2 right-2 md:top-3 md:right-3 z-10 bg-white rounded-full p-2 hover:scale-110 transition"
        >
          {favorite ? "❤️" : "🤍"}
        </button>

        {/* Poster */}
        <img
          src={image}
          alt={movie.title}
          className="w-full h-64 md:h-80 object-cover"
        />

        {/* Details */}
        <div className="p-4">

          <h2 className="text-white font-bold text-sm md:text-lg line-clamp-1">
            {movie.title}
          </h2>

          <div className="flex justify-between mt-3 text-gray-300 text-xs md:text-base">

            <span>
              ⭐ {movie.vote_average.toFixed(1)}
            </span>

            <span>
              {movie.release_date?.slice(0, 4)}
            </span>

          </div>

        </div>

      </div>
    </Link>
  );
}

export default MovieCard;