import MovieCard from "./MovieCard";
import NoResults from "./NoResults";

function MovieSection({ title, movies }) {
  return (
    <section className="max-w-7xl mx-auto px-6 py-8">
      <h2 className="text-2xl md:text-4xl font-bold text-white mb-8">
        {title}
      </h2>

      {movies.length === 0 ? (
        <NoResults />
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {movies.map((movie) => (
            <MovieCard
              key={movie.id}
              movie={movie}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default MovieSection;