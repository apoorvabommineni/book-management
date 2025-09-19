import React, { useEffect } from "react";
import { useForm } from "react-hook-form";

export default function BookForm({ onSubmit, initialData, onClose }) {
  const { register, handleSubmit, reset } = useForm({
    defaultValues: initialData || {
      title: "",
      author: "",
      genre: "",
      year: "",
      status: "Available",
    },
  });

  useEffect(() => {
    reset(
      initialData || {
        title: "",
        author: "",
        genre: "",
        year: "",
        status: "Available",
      }
    );
  }, [initialData, reset]);

  const styles = {
  input: {
    width: "100%",
    padding: "6px",
    border: "1px solid #ccc",
    borderRadius: "4px",
    marginTop: "4px",
  },
  btn: {
    padding: "8px 12px",
    background: "#007bff",
    color: "white",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
  },
  modal: {
    position: "fixed",   // ✅ makes it overlay instead of inline
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.5)", 
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 999,         // ✅ ensures modal is on top
  },
  modalContent: {
    backgroundColor: "white",
    padding: 20,
    borderRadius: 8,
    width: "400px",
  },
};

  return (
    <div style={styles.modal}>
      <div style={styles.modalContent}>
        {/* Header with Close button */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <h3>{initialData ? "Edit Book" : "Add Book"}</h3>
          <button
            onClick={onClose}
            style={{
              background: "transparent",
              border: "none",
              fontSize: "18px",
              cursor: "pointer",
            }}
          >
            ❌
          </button>
        </div>

    <form onSubmit={handleSubmit(onSubmit)}>
  <div style={{ marginBottom: "12px" }}>
    <label>Title:</label>
    <input style={styles.input} {...register("title", { required: true })} />
  </div>
  <div style={{ marginBottom: "12px" }}>
    <label>Author:</label>
    <input style={styles.input} {...register("author", { required: true })} />
  </div>
  <div style={{ marginBottom: "12px" }}>
    <label>Genre:</label>
    <input style={styles.input} {...register("genre", { required: true })} />
  </div>
  <div style={{ marginBottom: "12px" }}>
    <label>Year:</label>
    <input
      style={styles.input}
      type="number"
      {...register("year", { required: true })}
    />
  </div>
  <div style={{ marginBottom: "12px" }}>
    <label>Status:</label>
    <select style={styles.input} {...register("status")}>
      <option value="Available">Available</option>
      <option value="Issued">Issued</option>
    </select>
  </div>
  <button type="submit" style={styles.btn}>
    {initialData ? "Update" : "Add"}
  </button>
</form>

      </div>
    </div>
  );
}

