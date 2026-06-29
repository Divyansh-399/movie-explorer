import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-gray-900 sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">

        <Link
          to="/"
          className="text-red-500 font-bold text-xl md:text-3xl"
        >
          🎬 Movie Explorer
        </Link>

        <div className="flex gap-3 md:gap-8 text-sm md:text-lg">

          <Link
            to="/"
            className="text-white hover:text-red-500"
          >
            Home
          </Link>

          <Link
            to="/favorites"
            className="text-white hover:text-red-500"
          >
            ❤️ Favorites
          </Link>

        </div>

      </div>
    </nav>
  );
}

export default Navbar;