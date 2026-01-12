import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "./Navbar";



const BookDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // Assuming books is available in scope or imported
  const book = books.find((b) => b.id === Number(id));

  const [liked, setLiked] = useState(false);
  const [rented, setRented] = useState(false);

  if (!book) {
    return <h2 style={{ padding: "20px", color: "#9A5F3C" }}>Book not found</h2>;
  }

  return (
    <div style={{ backgroundColor: "#C2B280", minHeight: "100vh" }}>
      <Navbar />

      <div
        style={{
          display: "flex",
          gap: "30px",
          padding: "40px",
          maxWidth: "1000px",
          margin: "auto",
          color: "#3B2F2F"
        }}
      >
        <img
          src={book.cover}
          alt={book.title}
          style={{
            width: "300px",
            height: "450px",
            objectFit: "cover",
            borderRadius: "10px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
            border: "3px solid #9A5F3C" // Cognac border
          }}
        />

        <div>
          <h1 style={{ color: "#9A5F3C" }}>{book.title}</h1>
          <p><b>Author:</b> {book.author}</p>
          <p><b>Year:</b> {book.year}</p>
          <p><b>Genre:</b> {book.genre}</p>
          <p><b>ISBN:</b> {book.isbn}</p>

          <p style={{ marginTop: "15px", lineHeight: "1.6" }}>
            {book.description || "No description available."}
          </p>

          <div style={{ marginTop: "30px", display: "flex", gap: "15px" }}>
            <button
              onClick={() => setLiked(!liked)}
              style={btn}
            >
              {liked ? "❤️ Liked" : "🤍 Like"}
            </button>

            <button
              onClick={() => {
                setRented(true);
                alert("Book rented successfully!");
              }}
              style={{
                ...btn,
                background: rented ? "#A0522D" : "#9A5F3C" // Cognac tone
              }}
              disabled={rented}
            >
              {rented ? "Rented" : "📚 Rent Book"}
            </button>

            <button
              onClick={() => navigate(-1)}
              style={{ ...btn, background: "#555" }}
            >
              ← Back
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const btn = {
  padding: "10px 20px",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
  background: "#9A5F3C", // Cognac default
  color: "#fff",
  fontSize: "15px"
};

export default BookDetails;
