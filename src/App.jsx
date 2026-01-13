import "./App.css";
import axios from "axios";
import { useState, useEffect } from "react";

function App() {
  const [bookName, setBookName] = useState("");
  const [books, setBooks] = useState([]);

  async function getSearch () {
    if (!bookName) return;
    let response = await axios.get(`https://www.googleapis.com/books/v1/volumes?q=${bookName}`)
    setBooks(response.data.items);
  }
  
  useEffect(() => {
    getSearch();
  }, [bookName]);

  return (
    <div className="App">
      <h1>Find a Book</h1>
      <input type="text" placeholder="Enter a book name"
      value={bookName}
      onChange={(e) => setBookName(e.target.value)} />
      {books.map((book) => (
        <div key={book.id}>
          <ul>
            <li>{book.volumeInfo.title}</li>
          </ul>
        </div>
      ))}
    </div>
  );
}

export default App;
