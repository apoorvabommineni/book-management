import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  getBooks,
  removeBook,
  createBook,
  editBook,
  setSearch,
  setFilterGenre,
  setFilterStatus,
  setCurrentPage,
} from "../redux/slices/book";
import BookForm from "./bookForm";
import { toast } from "react-toastify";

// --------------------------------------------------------------------------------------------------------

export default function BookList() {
  const dispatch = useDispatch();
  const {
    items,
    loading,
    error,
    search,
    filterGenre,
    filterStatus,
    currentPage,
    itemsPerPage,
  } = useSelector((state) => state.books);

  const [showForm, setShowForm] = useState(false);
  const [editingBook, setEditingBook] = useState(null);

  useEffect(() => {
    dispatch(getBooks());
  }, [dispatch]);

  const handleAdd = () => {
    setEditingBook(null);
    setShowForm(true);
  };

  const handleEdit = (book) => {
    setEditingBook(book);
    setShowForm(true);
  };

  const handleSubmit = (data) => {
    if (editingBook) {
      dispatch(editBook({ id: editingBook.id, book: data }))
        .unwrap()
        .then(() => toast.success("Book updated successfully"))
        .catch(() => toast.error("Update failed"));
    } else {
      dispatch(createBook(data))
        .unwrap()
        .then(() => toast.success("Book added successfully"))
        .catch(() => toast.error("Add failed"));
    }
    setShowForm(false);
  };
  // Filtering & searching
  let filteredBooks = items.filter(
    (book) =>
      book?.title?.toLowerCase().includes(search?.toLowerCase()) ||
      book?.author?.toLowerCase().includes(search?.toLowerCase())
  );

  if (filterGenre !== "All") {
    filteredBooks = filteredBooks.filter((b) => b.genre === filterGenre);
  }
  if (filterStatus !== "All") {
    filteredBooks = filteredBooks.filter((b) => b.status === filterStatus);
  }

  // Pagination
  const totalPages = Math.ceil(filteredBooks.length / itemsPerPage);
  const start = (currentPage - 1) * itemsPerPage;
  const paginatedBooks = filteredBooks.slice(start, start + itemsPerPage);

  if (loading) return <p>Loading books...</p>;
  if (error) return <p>Error: {error}</p>;

  const styles = {
    th: {
      border: "1px solid #ddd",
      padding: "8px",
      textAlign: "left",
    },
    td: {
      border: "1px solid #ddd",
      padding: "8px",
    },
  };

  return (
    <div>
      <h2 style={{ marginBottom: "15px" }}>Book Dashboard</h2>
      <div
        style={{
          marginBottom: 10,
          display: "flex",
          flexWrap: "wrap",
          gap: "10px", // ✅ spacing between items
          alignItems: "center",
        }}
      >
        <input
          type="text"
          placeholder="Search by title or author..."
          value={search}
          onChange={(e) => dispatch(setSearch(e.target.value))}
          style={{ flex: "1 1 200px", padding: "6px" }}
        />
        <select
          value={filterGenre}
          onChange={(e) => dispatch(setFilterGenre(e.target.value))}
          style={{ padding: "6px" }}
        >
          <option value="All">All Genres</option>
          {[...new Set(items.map((b) => b.genre))].map((genre) => (
            <option key={genre}>{genre}</option>
          ))}
        </select>
        <select
          value={filterStatus}
          onChange={(e) => dispatch(setFilterStatus(e.target.value))}
          style={{ padding: "6px" }}
        >
          <option value="All">All Status</option>
          <option value="Available">Available</option>
          <option value="Issued">Issued</option>
        </select>
        <button
          onClick={handleAdd}
          style={{
            padding: "6px 12px",
            background: "#007bff",
            color: "white",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
          }}
        >
          + Add Book
        </button>
      </div>

      {/* ✅ Scrollable Table */}
      <div style={{ maxHeight: "400px", overflowY: "auto" }}>
        <table
          style={{
            width: "100%",
            marginTop: 10,
            borderCollapse: "collapse",
            border: "1px solid #ddd", // ✅ outer border
          }}
        >
          <thead>
            <tr style={{ backgroundColor: "#f9f9f9" }}>
              <th style={styles.th}>Title</th>
              <th style={styles.th}>Author</th>
              <th style={styles.th}>Genre</th>
              <th style={styles.th}>Year</th>
              <th style={styles.th}>Status</th>
              <th style={styles.th}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {paginatedBooks.map((book) => (
              <tr key={book.id}>
                <td style={styles.td}>{book.title}</td>
                <td style={styles.td}>{book.author}</td>
                <td style={styles.td}>{book.genre}</td>
                <td style={styles.td}>{book.year}</td>
                <td style={styles.td}>{book.status}</td>
                <td style={styles.td}>
                  <button
                    style={{ marginRight: "5px", padding: "4px 8px" }}
                    onClick={() => handleEdit(book)}
                  >
                    Edit
                  </button>
                  <button
                    style={{
                      padding: "4px 8px",
                      background: "red",
                      color: "white",
                      border: "none",
                      borderRadius: "4px",
                      cursor: "pointer",
                    }}
                    onClick={() =>
                      dispatch(removeBook(book.id))
                        .unwrap()
                        .then(() => toast.success("Book deleted successfully"))
                        .catch(() => toast.error("Delete failed"))
                    }
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ✅ Pagination only at bottom */}
      <div
        style={{
          marginTop: 10,
          display: "flex",
          justifyContent: "flex-end", // ✅ pushes it to right
        }}
      >
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
          <button
            key={num}
            onClick={() => dispatch(setCurrentPage(num))}
            style={{
              margin: "0 5px",
              fontWeight: num === currentPage ? "bold" : "normal",
            }}
          >
            {num}
          </button>
        ))}
      </div>

      {showForm && (
        <BookForm
          onSubmit={handleSubmit}
          initialData={editingBook}
          onClose={() => setShowForm(false)}
        />
      )}
    </div>
  );
}
