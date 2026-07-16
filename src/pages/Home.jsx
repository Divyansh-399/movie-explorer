import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import SearchBar from "../components/SearchBar";
import GenreFilter from "../components/GenreFilter";
import MovieSection from "../components/MovieSection";
import Footer from "../components/Footer";
import Spinner from "../components/Spinner";
import api from "../services/api";

function Home() {
  const [movies, setMovies] = useState([]);
  const [popularMovies, setPopularMovies] = useState([]);
  const [topRatedMovies, setTopRatedMovies] = useState([]);
  const [genres, setGenres] = useState([]);
  const [selectedGenre, setSelectedGenre] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadMovies();
    fetchGenres();
  }, []);

  const loadMovies = async () => {
    setLoading(true);

    try {
      const [trendingRes, popularRes, topRatedRes] = await Promise.all([
        api.get("/trending/movie/week", {
          params: {
            api_key: import.meta.env.VITE_TMDB_API_KEY,
          },
        }),
        api.get("/movie/popular", {
          params: {
            api_key: import.meta.env.VITE_TMDB_API_KEY,
          },
        }),
        api.get("/movie/top_rated", {
          params: {
            api_key: import.meta.env.VITE_TMDB_API_KEY,
          },
        }),
      ]);

      setMovies(trendingRes.data.results);
      setPopularMovies(popularRes.data.results);
      setTopRatedMovies(topRatedRes.data.results);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const fetchGenres = async () => {
    try {
      const response = await api.get("/genre/movie/list", {
        params: {
          api_key: import.meta.env.VITE_TMDB_API_KEY,
        },
      });

      setGenres(response.data.genres);
    } catch (error) {
      console.error(error);
    }
  };

  const filterByGenre = async (genreId) => {
    setSelectedGenre(genreId);

    if (genreId === 0) {
      loadMovies();
      return;
    }

    setLoading(true);

    try {
      const response = await api.get("/discover/movie", {
        params: {
          api_key: import.meta.env.VITE_TMDB_API_KEY,
          with_genres: genreId,
        },
      });

      setMovies(response.data.results);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const searchMovies = async (query) => {
    if (!query) {
      loadMovies();
      return;
    }

    setLoading(true);

    try {
      const response = await api.get("/search/movie", {
        params: {
          api_key: import.meta.env.VITE_TMDB_API_KEY,
          query,
        },
      });

      setMovies(response.data.results);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900">
      <Navbar />

      <Hero />

      <SearchBar onSearch={searchMovies} />

      <GenreFilter
        genres={genres}
        selectedGenre={selectedGenre}
        onSelectGenre={filterByGenre}
      />

      {loading ? (
        <Spinner />
      ) : (
        <>
          <MovieSection
            title="🔥 Trending Movies"
            movies={movies}
          />

          <MovieSection
            title="⭐ Popular Movies"
            movies={popularMovies}
          />

          <MovieSection
            title="🏆 Top Rated Movies"
            movies={topRatedMovies}
          />
        </>
      )}
      <Footer />
    </div>
  );
}

export default Home;