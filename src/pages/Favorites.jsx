import MovieSection from "../components/MovieSection";
import { useFavorites } from "../context/FavoritesContext";

function Favorites() {
  const { favorites } = useFavorites();

  return (
    <div className="min-h-screen bg-gray-900">
      <MovieSection
        title="❤️ Favorite Movies"
        movies={favorites}
      />
    </div>
  );
}

export default Favorites;