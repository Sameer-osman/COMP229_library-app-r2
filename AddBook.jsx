import { useState } from "react";
import axios from "axios";

export default function AddBook() {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [message, setMessage] = useState("");

  const handleAdd = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("http://localhost:3000/api/books", {
        title: title,
        author: author,
        year: 2025,
        genre: "Fiction"
      });

      console.log("BOOK SAVED:", res.data);
      setMessage("Book added successfully!");
    } catch (err) {
      console.log("ERROR:", err);
      setMessage("Error adding book");
    }
  };

  return (
    <div style={{ padding: "40px" }}>
      <h2>Add Book</h2>

      <form onSubmit={handleAdd}>
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        /><br/>

        <input
          type="text"
          placeholder="Author"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
        /><br/>

        <button type="submit">Add Book</button>
      </form>

      <p>{message}</p>
    </div>
  );
}
