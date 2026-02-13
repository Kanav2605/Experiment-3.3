function BookItem({ book, removeBook }) {
  return (
    <div className="book-item">
      <div>
        <h3>{book.title}</h3>
        <p>{book.author}</p>
      </div>

      <button onClick={() => removeBook(book.id)}>Remove</button>
    </div>
  );
}

export default BookItem;
