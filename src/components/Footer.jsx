import { FaGithub, FaLinkedin } from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-400 mt-16 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-6 py-8">

        <div className="flex flex-col md:flex-row justify-between items-center gap-6">

          {/* Left */}
          <div className="text-center md:text-left">
            <h2 className="text-xl font-bold text-red-500">
              🎬 Movie Explorer
            </h2>

            <p className="mt-2 text-sm">
              Discover Trending, Popular and Top Rated Movies
              using the TMDB API.
            </p>
          </div>

          {/* Center */}
          <div className="text-center">
            <p className="text-sm">
              Built with ❤️ using React, Tailwind CSS & TMDB API
            </p>

            <p className="text-xs mt-2">
              © {new Date().getFullYear()} Divyansh Purohit
            </p>
          </div>

          {/* Right */}
          <div className="flex gap-5 text-2xl">

            <a
              href="https://github.com/Divyansh-399"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition"
            >
              <FaGithub />
            </a>

            <a
              href="https://www.linkedin.com/in/divyansh-purohit-b5989b209/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-400 transition"
            >
              <FaLinkedin />
            </a>

          </div>

        </div>

      </div>
    </footer>
  );
}

export default Footer;