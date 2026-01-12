import React, { useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import axios from "axios";
import Navbar from "./Navbar.jsx";
import Sidebar from "./Sidebar.jsx";

// Sand & Cognac Theme Colors
const theme = {
  ivory: "#F8F1E9",
  sand: "#D2B48C", 
  cognac: "#C68E4A",
  chestnut: "#8B4513",
  coffee: "#6F4E37",
  espresso: "#3D2B1F",
  success: "#27ae60",
  danger: "#e74c3c",
};

// Heart icon SVG component
const HeartIcon = ({ isLiked, size = 20, onClick }) => (
  <button
    onClick={onClick}
    style={{
      border: "none",
      background: "none",
      cursor: "pointer",
      padding: "6px",
      borderRadius: "50%",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
      boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
      transform: "scale(1)",
      width: "36px",
      height: "36px",
    }}
    onMouseEnter={(e) => {
      e.target.style.transform = "scale(1.1)";
      e.target.style.background = theme.cognac + "20";
    }}
    onMouseLeave={(e) => {
      e.target.style.transform = "scale(1)";
      e.target.style.background = "none";
    }}
  >
    <svg
      viewBox="0 0 24 24"
      fill={isLiked ? theme.cognac : "none"}
      stroke={isLiked ? theme.cognac : theme.cognac}
      strokeWidth={isLiked ? "0" : "2"}
      strokeLinecap="round"
      strokeLinejoin="round"
      width={size}
      height={size}
      style={{ transition: "all 0.3s ease" }}
    >
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  </button>
);

const Home = () => {
  const [searchParams] = useSearchParams();
  const category = searchParams.get("category");

  const [searchTerm, setSearchTerm] = useState("");
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  // Track likes per book
  const [likes, setLikes] = useState({});

  const fetchBooks = async () => {
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:5000/api/books");
      setBooks(res.data || []);
    } catch (err) {
      console.error("Error fetching books:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBooks();
    const interval = setInterval(fetchBooks, 10000);
    const handleStorageChange = () => {
      fetchBooks();
    };
    window.addEventListener("storage", handleStorageChange);

    return () => {
      clearInterval(interval);
      window.removeEventListener("storage", handleStorageChange);
    };
  }, []);

  // Toggle like for a specific book
  const toggleLike = (bookId) => {
    setLikes(prev => ({
      ...prev,
      [bookId]: !prev[bookId]
    }));
  };

  const filteredBooks = (category
    ? books.filter((book) =>
        book.genre?.toLowerCase() === category.toLowerCase()
      )
    : books
  ).filter(
    (book) =>
      book.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.author?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const isBookUnavailable = (book) => 
    book.isRented || book.status === 'accepted' || book.available === false;

  return (
    <div style={{ 
      background: `linear-gradient(135deg, ${theme.ivory} 0%, ${theme.sand} 50%, ${theme.cognac} 100%)`,
      minHeight: "100vh", 
      color: theme.espresso,
      fontFamily: "system-ui, -apple-system, sans-serif"
    }}>
      <div style={{ display: "flex", justifyContent: "center", padding: "20px" }}>
        <input
          type="text"
          placeholder="Search books..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{
            width: "20%",
            padding: "10px",
            fontSize: "16px",
            borderRadius: "20px",
            border: `1px solid ${theme.cognac}`,
            outline: "none",
            textAlign: "center",
            marginTop: "7vh",
            marginLeft: "0vh",
            backgroundColor: theme.ivory,
            color: theme.espresso,
            boxShadow: `0 4px 12px ${theme.cognac}20`
          }}
        />
      </div>

      <Navbar />

      <div style={{ display: "flex" }}>
        <Sidebar />

        <div style={{ padding: "20px", flex: 1 }}>
          <h1 style={{ color: theme.espresso }}>{category ? `${category} Books` : "Newest Books"}</h1>

          {loading ? (
            <p style={{ color: theme.coffee }}>Loading books...</p>
          ) : (
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(7, 1fr)",
                gap: "20px",
                maxHeight: "80vh",
                overflowY: "auto",
              }}
            >
              {filteredBooks.map((book) => (
                <Link
                  key={book._id || book.id}
                  to={`/book/${book._id || book.id}`}
                  style={{ textDecoration: "none", color: theme.espresso }}
                >
                  <div
                    style={{
                      width: "190px",
                      border: `1px solid ${theme.cognac}`,
                      borderRadius: "10px",
                      padding: "12px",
                      background: theme.ivory,
                      textAlign: "center",
                      color: theme.espresso,
                      boxShadow: `0 4px 12px ${theme.sand}20`,
                      position: "relative"
                    }}
                  >
                    {/* Like button positioned at top-right corner */}
                    <div style={{
                      position: "absolute",
                      top: "8px",
                      right: "8px",
                      zIndex: 10
                    }}>
                      <HeartIcon 
                        isLiked={likes[book._id || book.id] || false}
                        onClick={(e) => {
                          e.preventDefault(); // Prevent navigation
                          toggleLike(book._id || book.id);
                        }}
                      />
                    </div>

                    <img
                      src={book.cover}
                      alt={book.title}
                      style={{
                        width: "150px",
                        height: "220px",
                        objectFit: "cover",
                        borderRadius: "5px",
                        border: `2px solid ${theme.cognac}`,
                        marginBottom: "8px"
                      }}
                    />
                    <h3 style={{ fontSize: "15px", color: theme.espresso }}>{book.title}</h3>
                    <p style={{ fontSize: "13px", color: theme.coffee }}>{book.author}</p>
                    <p style={{ fontSize: "12px", color: theme.coffee }}>{book.year}</p>

                    <div
                      style={{
                        marginTop: "8px",
                        padding: "4px 8px",
                        borderRadius: "6px",
                        background: isBookUnavailable(book) ? theme.danger : theme.success,
                        color: "#fff",
                        fontSize: "12px",
                        fontWeight: "bold",
                      }}
                    >
                      {isBookUnavailable(book) ? "❌ Not Available" : "✅ Available"}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Home;