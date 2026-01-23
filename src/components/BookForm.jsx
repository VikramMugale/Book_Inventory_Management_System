import { useEffect, useState } from "react";
import { addBook, getBookById, updateBook } from "../api/bookService";
import { useNavigate, useParams } from "react-router-dom";

const BookForm = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = Boolean(id);

  const [book, setBook] = useState({
    title: "",
    author: "",
    publisher: "",
    publishedDate: "",
    email: "",
    age: "",
    description: ""
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [submitError, setSubmitError] = useState("");

  useEffect(() => {
    if (isEdit) {
      setLoading(true);
      getBookById(id)
        .then((res) => setBook(res.data))
        .catch((err) => {
          setSubmitError("Failed to load book. Please try again.");
          console.error("Error loading book:", err);
        })
        .finally(() => setLoading(false));
    }
  }, [id, isEdit]);

  const validate = () => {
    let e = {};

    // Title validation - required string
    if (!book.title.trim()) {
      e.title = "Title is required";
    } else if (book.title.trim().length < 2) {
      e.title = "Title must be at least 2 characters long";
    }

    // Author validation - required string
    if (!book.author.trim()) {
      e.author = "Author is required";
    } else if (book.author.trim().length < 2) {
      e.author = "Author name must be at least 2 characters long";
    }

    // Publisher validation - required string
    if (!book.publisher.trim()) {
      e.publisher = "Publisher is required";
    } else if (book.publisher.trim().length < 2) {
      e.publisher = "Publisher name must be at least 2 characters long";
    }

    // Published Date validation - optional but validate format if provided
    if (book.publishedDate.trim()) {
      const dateRegex = /^(\d{4}(-\d{2}(-\d{2})?)?|\d{4})$/;
      if (!dateRegex.test(book.publishedDate.trim())) {
        e.publishedDate = "Please enter a valid date (YYYY, YYYY-MM, or YYYY-MM-DD)";
      }
    }

    // Email validation - required and must be valid email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!book.email.trim()) {
      e.email = "Email is required";
    } else if (!emailRegex.test(book.email.trim())) {
      e.email = "Please enter a valid email address (e.g., user@example.com)";
    }

    // Age validation - required and must be a positive integer
    if (!book.age || book.age.toString().trim() === "") {
      e.age = "Age is required";
    } else {
      const ageNum = Number(book.age);
      if (!Number.isInteger(ageNum) || ageNum <= 0) {
        e.age = "Age must be a positive integer (e.g., 5, 10, 18)";
      } else if (ageNum > 120) {
        e.age = "Age must be a reasonable number (less than 120)";
      }
    }

    // Description validation - required string
    if (!book.description.trim()) {
      e.description = "Description is required";
    } else if (book.description.trim().length < 10) {
      e.description = "Description must be at least 10 characters long";
    }

    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleChange = (e) => {
    setBook({ ...book, [e.target.name]: e.target.value });
    // Clear error for the field being edited
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: "" });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError("");
    if (!validate()) return;

    setLoading(true);
    try {
      if (isEdit) {
        await updateBook(id, book);
      } else {
        await addBook(book);
      }
      navigate("/");
    } catch (err) {
      setSubmitError(
        err.response?.data?.message || 
        `Failed to ${isEdit ? "update" : "add"} book. Please try again.`
      );
      console.error("Error saving book:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-container">
      <h2>{isEdit ? "✏️ Edit Book" : "➕ Add New Book"}</h2>

      <form onSubmit={handleSubmit}>
        
        <label>Title</label>
        <input
          name="title"
          placeholder="Enter book title"
          value={book.title}
          onChange={handleChange}
        />
        {errors.title && <span>{errors.title}</span>}

        <label>Author</label>
        <input
          name="author"
          placeholder="Enter author name"
          value={book.author}
          onChange={handleChange}
        />
        {errors.author && <span>{errors.author}</span>}

        <label>Publisher</label>
        <input
          name="publisher"
          placeholder="Enter publisher name"
          value={book.publisher}
          onChange={handleChange}
        />
        {errors.publisher && <span>{errors.publisher}</span>}

        <label>Published Date</label>
        <input
          name="publishedDate"
          placeholder="YYYY or full date"
          value={book.publishedDate}
          onChange={handleChange}
        />
        {errors.publishedDate && <span>{errors.publishedDate}</span>}

        <label>Email</label>
        <input
          type="email"
          name="email"
          placeholder="publisher@email.com"
          value={book.email}
          onChange={handleChange}
        />
        {errors.email && <span>{errors.email}</span>}

        <label>Age</label>
        <input
          type="number"
          name="age"
          placeholder="Enter age (integer)"
          value={book.age}
          onChange={handleChange}
        />
        {errors.age && <span>{errors.age}</span>}

        <label>Description</label>
        <textarea
          name="description"
          placeholder="Brief description of the book"
          value={book.description}
          onChange={handleChange}
        ></textarea>
        {errors.description && <span>{errors.description}</span>}

        {submitError && (
          <div style={{ 
            color: "#dc2626", 
            fontSize: "14px", 
            marginTop: "10px",
            padding: "8px",
            background: "#fee2e2",
            borderRadius: "6px"
          }}>
            {submitError}
          </div>
        )}

        <div style={{ display: "flex", gap: "10px" }}>
          <button type="submit" disabled={loading}>
            {loading ? "Processing..." : isEdit ? "Update Book" : "Add Book"}
          </button>
          <button
            type="button"
            style={{ background: "#94a3b8", color: "white" }}
            onClick={() => navigate("/")}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default BookForm;
