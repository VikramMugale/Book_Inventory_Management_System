import { useEffect, useState } from "react";
import { getAllBooks, deleteBook } from "../api/bookService";
import { useNavigate } from "react-router-dom";

const BookTable = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const fetchBooks = async () => {
    try {
      setLoading(true);
      setError("");
      const res = await getAllBooks();
      setBooks(res.data);
    } catch (err) {
      setError("Failed to load books. Please try again.");
      console.error("Error fetching books:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this book?")) {
      try {
        await deleteBook(id);
        fetchBooks();
      } catch (err) {
        alert("Failed to delete book. Please try again.");
        console.error("Error deleting book:", err);
      }
    }
  };

  if (loading) {
    return (
      <div>
        <h2 style={{ marginBottom: "15px", color: "#1e40af" }}>
          📖 Available Books
        </h2>
        <div style={{ textAlign: "center", padding: "40px", color: "#64748b" }}>
          Loading books...
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div>
        <h2 style={{ marginBottom: "15px", color: "#1e40af" }}>
          📖 Available Books
        </h2>
        <div style={{ 
          textAlign: "center", 
          padding: "40px", 
          color: "#dc2626",
          background: "#fee2e2",
          borderRadius: "8px",
          marginTop: "20px"
        }}>
          {error}
          <button 
            onClick={fetchBooks}
            style={{ 
              marginTop: "10px", 
              background: "#2563eb", 
              color: "white",
              padding: "8px 16px"
            }}
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <h2 style={{ marginBottom: "15px", color: "#1e40af" }}>
        📖 Available Books
      </h2>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Title</th>
              <th>Author</th>
              <th>Publisher</th>
              <th style={{ textAlign: "center" }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {books.length === 0 ? (
              <tr>
                <td colSpan="4" style={{ textAlign: "center", padding: "20px" }}>
                  No books available.
                </td>
              </tr>
            ) : (
              books.map((b) => (
                <tr key={b.id}>
                  <td>{b.title}</td>
                  <td>{b.author}</td>
                  <td>{b.publisher}</td>
                  <td style={{ textAlign: "center" }}>
                    <button onClick={() => navigate(`/view/${b.id}`)}>
                      View
                    </button>
                    <button onClick={() => navigate(`/edit/${b.id}`)}>
                      Edit
                    </button>
                    <button onClick={() => handleDelete(b.id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default BookTable;
