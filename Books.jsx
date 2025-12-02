import { useEffect, useState } from "react";
import axios from "axios";

export default function Books() {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:3000/api/books")
      .then((res) => setBooks(res.data))
      .catch((err) => console.log(err));
  }, []);

  // Delete function
  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:3000/api/books/${id}`);
      setBooks(books.filter((b) => b._id !== id));
    } catch (err) {
      console.log("Delete error:", err);
    }
  };

  return (
    <div style={{ padding: "40px" }}>
      <h2>Books List</h2>
      <p>This page displays all books stored in the system.</p>

      {books.length === 0 ? (
        <p>No books available.</p>
      ) : (
        <table
          border="1"
          cellPadding="10"
          style={{ width: "70%", marginTop: "20px", borderCollapse: "collapse" }}
        >
          <thead>
            <tr style={{ backgroundColor: "#f2f2f2" }}>
              <th>Title</th>
              <th>Author</th>
              <th>Year</th>
              <th>Genre</th>
              <th>Edit</th>
              <th>Delete</th>
            </tr>
          </thead>

          <tbody>
            {books.map((book) => (
              <tr key={book._id}>
                <td>{book.title}</td>
                <td>{book.author}</td>
                <td>{book.year}</td>
                <td>{book.genre}</td>

                {/* EDIT BUTTON */}
                <td>
                  <a
                    href={`/editbook/${book._id}`}
                    style={{ color: "blue", fontWeight: "bold" }}
                  >
                    Edit
                  </a>
                </td>

                {/* DELETE BUTTON */}
                <td>
                  <button
                    onClick={() => handleDelete(book._id)}
                    style={{
                      background: "red",
                      color: "white",
                      border: "none",
                      padding: "6px",
                      cursor: "pointer",
                    }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
