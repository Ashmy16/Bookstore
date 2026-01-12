import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import axios from "axios";

const BookDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [book, setBook] = useState(null);
  const [liked, setLiked] = useState(false);
  const [rentStatus, setRentStatus] = useState('available');
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState("");
  const [loading, setLoading] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  const theme = {
    sand100: "#F8F4ED", sand200: "#F2EDE3", sand300: "#EDE4D9",
    sand400: "#E3DCCA", sand500: "#D9CDB9", cognac100: "#D4B090",
    cognac200: "#C59E7A", cognac300: "#B68A68", cognac400: "#A7765A",
    cognac500: "#8E6350", gold: "#D4AF37", charcoal: "#2D1B14",
    parchment: "#FDFAF5"
  };

  const refreshRentStatus = async () => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user || !book) return 'available';

    try {
      const res = await axios.get(`http://localhost:5000/api/rent/status/${book._id}/${user.id}`);
      const serverStatus = res.data.status || 'available';
      
      const rentKey = `rent_${id}_${user.id}`;
      if (serverStatus === 'available') {
        localStorage.removeItem(rentKey);
      } else {
        localStorage.setItem(rentKey, serverStatus);
      }
      
      setRentStatus(serverStatus);
      return serverStatus;
    } catch (err) {
      const rentKey = `rent_${id}_${user.id}`;
      const fallbackStatus = localStorage.getItem(rentKey) || 'available';
      setRentStatus(fallbackStatus);
      return fallbackStatus;
    }
  };

  // Load book + comments ONCE per book ID
  useEffect(() => {
    const fetchBook = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/books");
        const found = res.data.find((b) => b._id === id);
        setBook(found || null);
        
        if (found) {
          const commentsRes = await axios.get(`http://localhost:5000/api/books/${id}/comments`);
          setComments(commentsRes.data);
          await refreshRentStatus();
        }
      } catch (err) {
        console.error("Error fetching book/comments:", err);
      }
    };
    
    fetchBook();
  }, [id]);

  // Continuous polling every 2 seconds
  useEffect(() => {
    const interval = setInterval(async () => {
      if (book) {
        await refreshRentStatus();
      }
    }, 2000);
    
    return () => clearInterval(interval);
  }, []);

  const handleAddComment = async (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    const user = JSON.parse(localStorage.getItem("user"));
    if (!user) {
      alert("Please login to add a comment");
      navigate("/login");
      return;
    }

    setLoading(true);
    try {
      const res = await axios.post(`http://localhost:5000/api/books/${id}/comments`, {
        text: newComment.trim(),
        userId: user.id,
        userName: user.name
      });
      setComments([res.data, ...comments]);
      setNewComment("");
    } catch (err) {
      console.error("Error adding comment:", err);
      alert("Failed to add comment");
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteComment = async (commentId) => {
    const currentUser = JSON.parse(localStorage.getItem("user"));
    if (!currentUser) {
      alert("Please login to delete comments");
      return;
    }

    if (!confirm("Delete this comment?")) return;

    setDeletingId(commentId);
    try {
      await axios.delete(`http://localhost:5000/api/books/${id}/comments/${commentId}`, {
        data: { userId: currentUser.id }
      });
      setComments(comments.filter(c => c._id !== commentId));
    } catch (err) {
      console.error("❌ Delete failed:", err.response?.data || err.message);
      alert("Delete failed");
    } finally {
      setDeletingId(null);
    }
  };

  const handleRentAction = async () => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user) {
      alert("Please login");
      navigate("/login");
      return;
    }

    const currentServerStatus = await refreshRentStatus();
    const rentKey = `rent_${id}_${user.id}`;

    if (currentServerStatus === 'available') {
      try {
        await axios.post("http://localhost:5000/api/rent", {
          bookId: book._id, bookTitle: book.title, userId: user.id, userName: user.name,
        });
        localStorage.setItem(rentKey, 'requested');
        setRentStatus('requested');
        alert("📩 Rent request sent! Waiting for admin approval...");
      } catch (err) {
        alert("Failed to send request");
      }
    } 
    else if (currentServerStatus === 'requested') {
      try {
        await axios.delete("http://localhost:5000/api/rent", {
          data: { bookId: book._id, userId: user.id }
        });
      } catch (err) {}
      localStorage.removeItem(rentKey);
      setRentStatus('available');
      alert("❌ Request cancelled!");
    } 
    else if (currentServerStatus === 'rented') {
      try {
        await axios.post("http://localhost:5000/api/return", {
          bookId: book._id, bookTitle: book.title, userId: user.id, userName: user.name,
        });
      } catch (err) {}
      localStorage.removeItem(rentKey);
      setRentStatus('available');
      alert("✅ Book returned!");
    }
  };

  if (!book) {
    return (
      <div style={{ 
        background: theme.sand100, 
        minHeight: "100vh", 
        display: "flex", 
        alignItems: "center", 
        justifyContent: "center", 
        padding: "40px" 
      }}>
        <h2 style={{ 
          color: theme.cognac400, 
          fontFamily: "'Georgia', serif", 
          fontSize: "2rem", 
          textAlign: "center" 
        }}>
          Book not found
        </h2>
      </div>
    );
  }

  const buttonBase = {
    padding: "14px 28px", 
    border: "none", 
    borderRadius: "12px", 
    cursor: "pointer",
    fontSize: "16px", 
    fontWeight: "500", 
    fontFamily: "'Inter', sans-serif",
    transition: "all 0.3s ease", 
    boxShadow: "0 4px 20px rgba(135,99,80,0.25)"
  };

  const likeButtonStyle = {
    ...buttonBase, 
    background: liked ? `linear-gradient(135deg, ${theme.cognac300}, ${theme.cognac400})` : `linear-gradient(135deg, ${theme.sand400}, ${theme.sand500})`,
    color: liked ? theme.parchment : theme.charcoal,
  };

  const getRentButtonProps = () => {
    if (rentStatus === 'available') {
      return {
        style: {
          ...buttonBase, 
          background: `linear-gradient(135deg, ${theme.gold}, ${theme.cognac200})`,
          color: theme.charcoal
        },
        text: "📚 Rent Book"
      };
    } else if (rentStatus === 'requested') {
      return {
        style: {
          ...buttonBase, 
          background: `linear-gradient(135deg, ${theme.cognac400}, ${theme.cognac500})`,
          color: theme.parchment
        },
        text: "❌ Cancel Request"
      };
    } else if (rentStatus === 'rented') {
      return {
        style: {
          ...buttonBase, 
          background: `linear-gradient(135deg, ${theme.cognac200}, ${theme.cognac300})`,
          color: theme.parchment
        },
        text: "🔄 Return Book"
      };
    }
  };

  const currentUser = JSON.parse(localStorage.getItem("user"));

  return (
    <div style={{
      background: `linear-gradient(180deg, ${theme.sand100} 0%, ${theme.sand200} 70%, ${theme.sand300} 100%)`,
      minHeight: "100vh", 
      fontFamily: "'Inter', sans-serif"
    }}>
      <Navbar />
      
      <div style={{
        display: "flex",
        flexWrap: "wrap",
        gap: "175px",
        padding: "240px 160px",
        maxWidth: "1600px",
        margin: "0 auto",
        width: "100%"
      }}>
        {/* Book Cover */}
        <div style={{
          flex: "0 0 320px",
          position: "relative",
          minWidth: "320px"
        }}>
          <div style={{
            width: "320px",
            height: "480px",
            background: `linear-gradient(145deg, ${theme.parchment} 0%, ${theme.sand200} 100%)`,
            borderRadius: "20px",
            boxShadow: "0 20px 60px rgba(135,99,80,0.25), 0 8px 25px rgba(227,220,202,0.2)",
            padding: "8px"
          }}>
            <img
              src={book.cover}
              alt={book.title}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                borderRadius: "12px"
              }}
            />
          </div>
        </div>

        {/* Book Details */}
        <div style={{ 
          flex: "1 1 500px", 
          minWidth: "400px",
          maxWidth: "600px"
        }}>
          <h1 style={{
            color: theme.charcoal,
            fontSize: "clamp(1.8rem, 4vw, 3rem)",
            fontWeight: "700",
            lineHeight: "1.1",
            marginBottom: "24px"
          }}>
            {book.title}
          </h1>

          {rentStatus !== 'available' && (
            <div style={{
              background: rentStatus === 'requested' ? theme.cognac100 : theme.sand100,
              padding: "12px 20px",
              borderRadius: "8px",
              border: `1px solid ${theme.cognac200}`,
              marginBottom: "20px",
              fontSize: "16px"
            }}>
              📋 Status: <strong>{rentStatus === 'requested' ? '⏳ Waiting for Admin' : '✅ Rented'}</strong>
            </div>
          )}

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
            gap: "16px",
            marginBottom: "32px"
          }}>
            <div>
              <span style={{ color: theme.cognac300, fontSize: "14px", fontWeight: "500", textTransform: "uppercase" }}>Author</span>
              <p style={{ color: theme.charcoal, fontSize: "18px", fontWeight: "600", margin: "4px 0 0 0" }}>{book.author}</p>
            </div>
            <div>
              <span style={{ color: theme.cognac300, fontSize: "14px", fontWeight: "500", textTransform: "uppercase" }}>Year</span>
              <p style={{ color: theme.charcoal, fontSize: "18px", fontWeight: "600", margin: "4px 0 0 0" }}>{book.year}</p>
            </div>
            <div>
              <span style={{ color: theme.cognac300, fontSize: "14px", fontWeight: "500", textTransform: "uppercase" }}>Genre</span>
              <p style={{ color: theme.charcoal, fontSize: "18px", fontWeight: "600", margin: "4px 0 0 0" }}>{book.genre}</p>
            </div>
            <div>
              <span style={{ color: theme.cognac300, fontSize: "14px", fontWeight: "500", textTransform: "uppercase" }}>ISBN</span>
              <p style={{ color: theme.charcoal, fontSize: "18px", fontWeight: "600", margin: "4px 0 0 0" }}>{book.isbn}</p>
            </div>
          </div>

          <div style={{
            background: theme.parchment,
            padding: "28px",
            borderRadius: "16px",
            border: `1px solid ${theme.sand400}`,
            boxShadow: "0 8px 32px rgba(227,220,202,0.15)",
            marginBottom: "40px"
          }}>
            <p style={{ color: theme.charcoal, fontSize: "17px", margin: 0, lineHeight: "1.7" }}>
              {book.description || "No description available."}
            </p>
          </div>

          {/* CLEAN BUTTONS - NO REFRESH BUTTON */}
          <div style={{ display: "flex", gap: "20px", flexWrap: "wrap", alignItems: "center" }}>
            <button 
              onClick={() => setLiked(!liked)} 
              style={likeButtonStyle}
              onMouseEnter={(e) => { 
                e.target.style.transform = "translateY(-2px)"; 
                e.target.style.boxShadow = "0 8px 25px rgba(135,99,80,0.4)"; 
              }}
              onMouseLeave={(e) => { 
                e.target.style.transform = "translateY(0)"; 
                e.target.style.boxShadow = "0 4px 20px rgba(135,99,80,0.25)"; 
              }}>
              {liked ? "❤️ Liked" : "👍 Like"}
            </button>

            <button 
              onClick={handleRentAction}
              style={getRentButtonProps().style}
              onMouseEnter={(e) => { 
                e.target.style.transform = "translateY(-2px)"; 
                e.target.style.boxShadow = "0 8px 30px rgba(182,138,104,0.4)"; 
              }}
              onMouseLeave={(e) => { 
                e.target.style.transform = "translateY(0)"; 
                e.target.style.boxShadow = "0 4px 20px rgba(135,99,80,0.25)"; 
              }}>
              {getRentButtonProps().text}
            </button>

            <button 
              onClick={() => navigate(-1)} 
              style={{
                ...buttonBase, 
                background: `linear-gradient(135deg, ${theme.cognac400}, ${theme.cognac500})`, 
                color: theme.parchment,
              }}
              onMouseEnter={(e) => { 
                e.target.style.transform = "translateY(-2px)"; 
                e.target.style.boxShadow = "0 8px 25px rgba(142,99,80,0.4)"; 
              }}
              onMouseLeave={(e) => { 
                e.target.style.transform = "translateY(0)"; 
                e.target.style.boxShadow = "0 4px 20px rgba(135,99,80,0.25)"; 
              }}>
              ← Back
            </button>
          </div>
        </div>

        {/* COMMENTS SECTION */}
        <div style={{
          flex: "0 0 380px",
          background: theme.parchment,
          padding: "24px 24px",
          borderRadius: "16px",
          border: `1px solid ${theme.sand400}`,
          boxShadow: "0 8px 32px rgba(227,220,202,0.2)",
          position:"sticky",
          top: "100px",
          height: "fit-content",
          maxHeight: "600px",
          minWidth: "320px"
        }}>
          <h3 style={{
            color: theme.charcoal, fontSize: "20px", fontWeight: "700",
            marginBottom: "20px", display: "flex", alignItems: "center", gap: "8px"
          }}>
            💬 Comments ({comments.length})
          </h3>

          <form onSubmit={handleAddComment} style={{ marginBottom: "20px" }}>
            <textarea
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="Share your thoughts..."
              style={{
                width: "93%", minHeight: "80px", padding: "12px",
                border: `2px solid ${theme.sand400}`, borderRadius: "10px",
                fontSize: "14px", resize: "vertical", background: theme.sand100,
                color: theme.charcoal, outline: "none"
              }}
              disabled={loading}
            />
            <button type="submit" disabled={loading || !newComment.trim()} style={{
              ...buttonBase, background: `linear-gradient(135deg, ${theme.gold}, ${theme.cognac200})`,
              color: theme.charcoal, width: "100%", marginTop: "10px", padding: "12px"
            }}>
              {loading ? "⏳ Posting..." : "💭 Post Comment"}
            </button>
          </form>

          <div style={{ maxHeight: "350px", overflowY: "auto" }}>
            {comments.length === 0 ? (
              <p style={{ color: theme.cognac300, textAlign: "center", fontSize: "14px", padding: "20px" }}>
                No comments yet. 💭 Be the first!
              </p>
            ) : (
              comments.map((comment) => {
                const isOwner = currentUser && (
                  currentUser.id === comment.userId || 
                  currentUser.id === comment.userId?._id ||
                  comment.userId === currentUser.id
                );

                return (
                  <div key={comment._id} style={{
                    background: theme.sand100, 
                    padding: "16px", 
                    borderRadius: "12px",
                    marginBottom: "12px", 
                    borderLeft: `4px solid ${theme.cognac200}`
                  }}>
                    <div style={{ 
                      display: "flex", 
                      justifyContent: "space-between", 
                      alignItems: "flex-start", 
                      marginBottom: "8px" 
                    }}>
                      <div>
                        <span style={{ 
                          fontWeight: "700", 
                          color: theme.charcoal, 
                          fontSize: "14px" 
                        }}>
                          {comment.userName}
                        </span>
                        {isOwner && (
                          <span style={{ 
                            marginLeft: "8px",
                            fontSize: "11px",
                            color: theme.cognac300,
                            background: theme.cognac100,
                            padding: "2px 6px",
                            borderRadius: "4px"
                          }}>
                            Your comment
                          </span>
                        )}
                      </div>
                      <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                        <span style={{ 
                          color: theme.cognac300, 
                          fontSize: "12px" 
                        }}>
                          {new Date(comment.createdAt).toLocaleDateString()}
                        </span>
                        {isOwner && (
                          <button
                            onClick={() => handleDeleteComment(comment._id)}
                            disabled={deletingId === comment._id}
                            title="Delete comment"
                            style={{
                              padding: "6px 10px",
                              background: deletingId === comment._id ? theme.sand400 : theme.cognac400,
                              color: theme.parchment,
                              border: "none",
                              borderRadius: "8px",
                              fontSize: "12px",
                              fontWeight: "500",
                              cursor: deletingId === comment._id ? "not-allowed" : "pointer",
                              boxShadow: "0 2px 8px rgba(167, 118, 80, 0.3)",
                              minWidth: "36px",
                              height: "28px",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center"
                            }}
                          >
                            {deletingId === comment._id ? "⏳" : "🗑️"}
                          </button>
                        )}
                      </div>
                    </div>
                    <p style={{ 
                      margin: "0", 
                      fontSize: "14px", 
                      color: theme.charcoal,
                      lineHeight: "1.4"
                    }}>
                      {comment.text}
                    </p>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookDetails;