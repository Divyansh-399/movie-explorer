function NoResults() {
  return (
    <div className="text-center py-20">
      <h2 className="text-white text-4xl font-bold">
        🎬 No Movies Found
      </h2>

      <p className="text-gray-400 mt-4">
        Try searching with another movie name.
      </p>
    </div>
  );
}

export default NoResults;