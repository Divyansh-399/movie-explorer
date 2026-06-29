import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import api from "../services/api";
import Spinner from "../components/Spinner";

function MovieDetails() {
  const { id } = useParams();

  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMovie();
  }, []);

  const fetchMovie = async () => {
    try {
      const response = await api.get(`/movie/${id}`, {
        params: {
          api_key: import.meta.env.VITE_TMDB_API_KEY,
        },
      });

      setMovie(response.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <Spinner />;
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white">

      <div className="max-w-7xl mx-auto py-8 px-5">

        <Link
          to="/"
          className="inline-block mb-8 text-red-500 hover:text-red-400 font-semibold"
        >
          ← Back
        </Link>

        <div className="grid md:grid-cols-2 gap-10">

          {/* Movie Poster */}
          <img
            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
            alt={movie.title}
            className="rounded-xl w-full shadow-lg"
          />

          {/* Movie Info */}
          <div>

            <h1 className="text-3xl md:text-5xl font-bold">
              {movie.title}
            </h1>

            <div className="flex flex-wrap gap-6 mt-6 text-lg">

              <span>
                ⭐ {movie.vote_average}
              </span>

              <span>
                📅 {movie.release_date}
              </span>

              <span>
                ⏳ {movie.runtime} min
              </span>

            </div>

            <div className="mt-6 flex flex-wrap gap-3">

              {movie.genres?.map((genre) => (
                <span
                  key={genre.id}
                  className="bg-red-500 px-3 py-1 rounded-full text-sm"
                >
                  {genre.name}
                </span>
              ))}

            </div>

            <p className="mt-8 text-gray-300 leading-8 text-sm md:text-lg">
              {movie.overview}
            </p>

          </div>

        </div>

      </div>

    </div>
  );
}

export default MovieDetails;