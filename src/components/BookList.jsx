import BookItem from "./BookItem";

function BookList({ books, removeBook }) {
  return (
    <div className="book-list">
      {books.length === 0 ? (
        <p>No books found.</p>
      ) : (
        books.map((book) => (
          <BookItem
            key={book.id}
            book={book}
            removeBook={removeBook}
          />
        ))
      )}
    </div>
  );
}

export default BookList;
