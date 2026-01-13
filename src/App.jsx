import "./App.css";
import axios from "axios";
import { useEffect, useState } from "react";

function App() {
  const [books, setBooks] = useState([]);
  const [searchValue, setSearchValue] = useState("");

  async function getData() {
    let response = await axios.get(
      `https://www.googleapis.com/books/v1/volumes?q=${searchValue}`
    );
    console.log(response);
    setBooks(response.data.items);
  }

  useEffect(() => {
    if (!searchValue) return;
    getData();
  }, [searchValue]);

  return (
    <div className="App">
      <h2>Find a Book</h2>
      <input
        type="text"
        placeholder="book name"
        onChange={(event) => setSearchValue(event.target.value)}
      />
      <hr></hr>
      <div className="App">
        {books.map((book) => (
          <li key={book.id}>{book.volumeInfo.title}</li>
        ))}
      </div>
    </div>
  );
}

export default App;
