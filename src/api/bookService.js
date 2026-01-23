// src/api/bookService.js
import axios from "axios";

const BASE_URL = "http://localhost:5000/books";

// Get all books
export const getAllBooks = async () => {
  return await axios.get(BASE_URL);
};

// Get single book by ID
export const getBookById = async (id) => {
  return await axios.get(`${BASE_URL}/${id}`);
};

// Add new book
export const addBook = async (book) => {
  return await axios.post(BASE_URL, book);
};

// Update existing book
export const updateBook = async (id, book) => {
  return await axios.put(`${BASE_URL}/${id}`, book);
};

// Delete book
export const deleteBook = async (id) => {
  return await axios.delete(`${BASE_URL}/${id}`);
};
