import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

export default function EditBook() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    axios
      .get(`http://localhost:3000/api/books/${id}`)
      .then((res) => {
        setTitle(res.data.title);
        setAuthor(res.data.author);
      })
      .catch((err) => console.log(err));
  }, [id]);

  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
      await axios.put(`http://localhost:3000/api/books/${id}`, {
        title,
        author,
        year: 2024,
        genre: "Fiction"
      });

      setMessage("Book updated successfully!");

      setTimeout(() => {
        navigate("/books");
      }, 1000);
    } catch (err) {
      setMessage("Error updating book");
      console.log(err);
    }
  };

  return (
    <div style={{ padding: "40px" }}>
      <h2>Edit Book</h2>

      <form onSubmit={handleUpdate}>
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

        <button type="submit">Save Changes</button>
      </form>

      <p>{message}</p>
    </div>
  );
}
