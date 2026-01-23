import { useEffect, useState } from "react";
import { getBookById } from "../api/bookService";
import { useParams, useNavigate } from "react-router-dom";

const BookDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    setError("");
    getBookById(id)
      .then((res) => setBook(res.data))
      .catch((err) => {
        setError("Failed to load book details. Please try again.");
        console.error("Error loading book:", err);
      })
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="details">
        <h3>Loading book details...</h3>
      </div>
    );
  }

  if (error || !book) {
    return (
      <div className="details">
        <h3 style={{ color: "#dc2626" }}>{error || "Book not found"}</h3>
        <button onClick={() => navigate("/")}>⬅ Back to Home</button>
      </div>
    );
  }

  return (
    <div className="details">
      <h2>📘 {book.title}</h2>

      <p><strong>Author:</strong> {book.author}</p>
      <p><strong>Publisher:</strong> {book.publisher}</p>
      <p><strong>Published Date:</strong> {book.publishedDate}</p>
      <p><strong>Contact Email:</strong> {book.email}</p>
      <p><strong>Recommended Age:</strong> {book.age}</p>

      <hr style={{ margin: "15px 0", border: "1px solid #e2e8f0" }} />

      <p>
        <strong>Description:</strong>
        <br />
        {book.description}
      </p>

      <div style={{ display: "flex", gap: "10px" }}>
        <button onClick={() => navigate("/")}>⬅ Back to Home</button>
        <button
          style={{ background: "#22c55e", color: "white" }}
          onClick={() => navigate(`/edit/${book.id}`)}
        >
          ✏️ Edit Book
        </button>
      </div>
    </div>
  );
};

export default BookDetails;
