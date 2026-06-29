import { useState } from "react";

function SearchBar({ onSearch }) {
  const [query, setQuery] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(query.trim());
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col md:flex-row justify-center gap-4 my-8 px-5"
    >
      <input
        type="text"
        placeholder="Search movies..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="w-full md:w-96 px-4 py-3 rounded-lg text-black bg-white border outline-none"
      />

      <button
        type="submit"
        className="bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-lg"
      >
        Search
      </button>
    </form>
  );
}

export default SearchBar;