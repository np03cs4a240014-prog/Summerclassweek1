function BookCard({ title, author, image }) {
  return (
    <div className="bg-white shadow-lg rounded-lg p-4 w-64">
      <img
        src={image}
        alt={title}
        className="h-60 w-full object-cover rounded"
      />

      <h2 className="text-xl font-bold mt-3">
        {title}
      </h2>

      <p>{author}</p>

      <button className="bg-green-600 text-white mt-4 px-4 py-2 rounded">
        Read
      </button>
    </div>
  );
}

export default BookCard;