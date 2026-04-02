const SearchBar = ({ search, setSearch }) => {
  return (
    <div className="p-2">
      <input
        type="text"
        placeholder="🔍 Search people, teams..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full p-4 rounded-2xl bg-white/10 backdrop-blur-lg text-white placeholder-gray-300 focus:ring-2 focus:ring-purple-400 outline-none"
      />
    </div>
  );
};

export default SearchBar;