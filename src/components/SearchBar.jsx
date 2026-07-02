function SearchBar() {
  return (
    <div className="flex justify-center my-6">
      <input
        type="text"
        placeholder="Search books..."
        className="border rounded-lg p-2 w-80"
      />
    </div>
  );
}

export default SearchBar;