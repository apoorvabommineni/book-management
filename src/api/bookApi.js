import axios from 'axios';

const API_URL = 'https://68cba9ec716562cf50748617.mockapi.io/books';

// READ
export const fetchBooks = () => axios.get(API_URL);

// CREATE
export const addBook = (book) => axios.post(API_URL, book);

// UPDATE
export const updateBook = (id, book) => axios.put(`${API_URL}/${id}`, book);

// DELETE
export const deleteBook = (id) => axios.delete(`${API_URL}/${id}`);
