function SearchBar() {
  return (
    <div className="w-full flex justify-center items-center my-6">
      <input
        type="text"
        placeholder="Search books"
        className="border rounded-lg p-2 w-80 text-center placeholder:text-center"
      />
    </div>
  );
}

export default SearchBar;