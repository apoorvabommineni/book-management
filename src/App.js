import React from "react";
import BookList from "../src/components/bookList";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  return (
    <div style={{ padding: 20 }}>
      <BookList />
      <ToastContainer position="top-right" autoClose={2000} />
    </div>
  );
}

export default App;
