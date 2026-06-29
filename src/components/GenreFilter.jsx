function GenreFilter({ genres, selectedGenre, onSelectGenre }) {
  return (
    <div className="max-w-7xl mx-auto px-6 mt-8 flex flex-wrap gap-3">

      <button
        onClick={() => onSelectGenre(0)}
        className={`px-4 py-2 rounded-full ${
          selectedGenre === 0
            ? "bg-red-500 text-white"
            : "bg-gray-700 text-white hover:bg-red-500"
        }`}
      >
        All
      </button>

      {genres.map((genre) => (
        <button
          key={genre.id}
          onClick={() => onSelectGenre(genre.id)}
          className={`px-4 py-2 rounded-full ${
            selectedGenre === genre.id
              ? "bg-red-500 text-white"
              : "bg-gray-700 text-white hover:bg-red-500"
          }`}
        >
          {genre.name}
        </button>
      ))}

    </div>
  );
}

export default GenreFilter;