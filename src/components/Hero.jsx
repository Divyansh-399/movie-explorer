function Hero() {
  return (
    <div
      className="relative h-[220px] md:h-[420px] bg-cover bg-center flex items-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=1600&q=80')",
      }}
    >
      <div className="absolute inset-0 bg-black/60"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-5">

        <h1 className="text-3xl md:text-6xl font-bold text-white">
          Welcome to Movie Explorer
        </h1>

        <p className="text-gray-300 mt-4 max-w-xl text-sm md:text-xl">
          Discover Trending, Popular and Top Rated Movies
        </p>

      </div>
    </div>
  );
}

export default Hero;