import { useState } from "react";
import BookForm from "./components/BookForm";
import BookList from "./components/BookList";
import "./index.css";

function App() {
  const [books, setBooks] = useState([
    { id: 1, title: "Clean Code", author: "Robert C. Martin" },
    { id: 2, title: "JavaScript Guide", author: "MDN" },
    { id: 3, title: "React Basics", author: "Dan Abramov" },
  ]);

  const [search, setSearch] = useState("");

  // Add book
  const addBook = (book) => {
    setBooks([...books, book]);
  };

  // Remove book
  const removeBook = (id) => {
    setBooks(books.filter((book) => book.id !== id));
  };

  // Search filter
  const filteredBooks = books.filter((book) =>
    book.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app">
      <h1>📚 Library Management System</h1>

      <input
        type="text"
        placeholder="Search books..."
        className="search"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <BookForm addBook={addBook} />
      <BookList books={filteredBooks} removeBook={removeBook} />
    </div>
  );
}

export default App;
