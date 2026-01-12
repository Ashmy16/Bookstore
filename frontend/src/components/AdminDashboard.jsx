import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const AdminDashboard = () => {
  const navigate = useNavigate();

  const [books, setBooks] = useState([]);
  const [users, setUsers] = useState([]);
  const [requests, setRequests] = useState([]);

  const [stats, setStats] = useState({
    totalBooks: 0,
    rentedBooks: 0,
    availableBooks: 0,
    totalUsers: 0,
  });

  const [activeTab, setActiveTab] = useState("books");
  const [showForm, setShowForm] = useState(false);

  const [newBook, setNewBook] = useState({
    title: "",
    author: "",
    year: "",
    genre: "",
    isbn: "",
    description: "",
    cover: "",
    isRented: false,
  });

  const [editingBookId, setEditingBookId] = useState(null);
  const [editedBook, setEditedBook] = useState({});

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const booksRes = await axios.get("http://localhost:5000/api/books");
      const usersRes = await axios.get("http://localhost:5000/api/users");
      const requestsRes = await axios.get("http://localhost:5000/api/rent");

      setBooks(booksRes.data);
      setUsers(usersRes.data);
      setRequests(requestsRes.data);

      setStats({
        totalBooks: booksRes.data.length,
        rentedBooks: booksRes.data.filter((b) => b.isRented).length,
        availableBooks: booksRes.data.filter((b) => !b.isRented).length,
        totalUsers: usersRes.data.length,
      });
    } catch (err) {
      console.error(err);
    }
  };

  // NEW BLOCK FUNCTION - ADDED
  const toggleBlockUser = async (userId, currentlyBlocked) => {
    try {
      await axios.patch(`http://localhost:5000/api/users/${userId}/block`, {
        isBlocked: !currentlyBlocked
      });
      fetchData();
    } catch (err) {
      console.error("Error blocking/unblocking user:", err);
      alert("Failed to update user status");
    }
  };

  const handleAddBook = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/books", newBook);
      setShowForm(false);
      setNewBook({
        title: "",
        author: "",
        year: "",
        genre: "",
        isbn: "",
        description: "",
        cover: "",
        isRented: false,
      });
      fetchData();
    } catch (err) {
      console.error(err);
    }
  };

  const cancelAddBook = () => {
    setShowForm(false);
    setNewBook({
      title: "",
      author: "",
      year: "",
      genre: "",
      isbn: "",
      description: "",
      cover: "",
      isRented: false,
    });
  };

  const saveEditedBook = async (bookId) => {
    try {
      await axios.put(`http://localhost:5000/api/books/${bookId}`, editedBook);
      setEditingBookId(null);
      setEditedBook({});
      fetchData();
    } catch (err) {
      console.error(err);
    }
  };

  const deleteBook = async (bookId) => {
    try {
      await axios.delete(`http://localhost:5000/api/books/${bookId}`);
      fetchData();
    } catch (err) {
      console.error(err);
    }
  };

  const deleteUser = async (userId) => {
    try {
      await axios.delete(`http://localhost:5000/api/users/${userId}`);
      fetchData();
    } catch (err) {
      console.error(err);
    }
  };

  const acceptRequest = async (requestId, bookId, userId, bookTitle) => {
    try {
      await axios.patch(`http://localhost:5000/api/rent/${requestId}`, {
        status: "accepted",
      });

      await axios.patch(`http://localhost:5000/api/books/${bookId}`, {
        isRented: true,
      });

      await axios.post("http://localhost:5000/api/notifications", {
        userId,
        bookId,
        message: `Your request for "${bookTitle}" has been accepted.`,
      });

      fetchData();
    } catch (err) {
      console.error(err);
    }
  };

  const rejectRequest = async (requestId, userId, bookTitle) => {
    try {
      await axios.patch(`http://localhost:5000/api/rent/${requestId}`, {
        status: "rejected",
      });

      await axios.post("http://localhost:5000/api/notifications", {
        userId,
        message: `Your request for "${bookTitle}" has been rejected.`,
      });

      fetchData();
    } catch (err) {
      console.error(err);
    }
  };

  const logout = () => {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const sideItem = (tab) => ({
    cursor: "pointer",
    padding: "12px 16px",
    borderRadius: "8px",
    marginBottom: "10px",
    background: activeTab === tab ? "#D2B48C" : "transparent",
    color: activeTab === tab ? "#3D2B1F" : "#F8F1E9",
    fontWeight: activeTab === tab ? "600" : "400",
    transition: "all 0.3s ease",
    border: activeTab === tab ? "1px solid #C68E4A" : "1px solid transparent",
  });

  // Sand & Cognac Theme Colors
  const theme = {
    ivory: "#F8F1E9",
    sand: "#D2B48C",
    cognac: "#C68E4A",
    chestnut: "#8B4513",
    coffee: "#6F4E37",
    espresso: "#3D2B1F",
    success: "#A8C4A0",
    danger: "#D98F8F",
  };

  return (
    <div style={{ 
      display: "flex", 
      height: "100vh",
      background: `linear-gradient(135deg, ${theme.ivory} 0%, ${theme.sand} 50%, ${theme.cognac} 100%)`,
      fontFamily: "system-ui, -apple-system, sans-serif",
    }}>
      {/* SIDEBAR */}
      <div style={{ 
        width: "240px", 
        background: theme.espresso, 
        color: theme.ivory, 
        padding: "24px 20px",
        boxShadow: "4px 0 20px rgba(0,0,0,0.1)",
      }}>
        <h2 style={{
          margin: "0 0 24px 0",
          fontSize: "24px",
          fontWeight: "700",
          color: theme.ivory,
          borderBottom: `2px solid ${theme.cognac}`,
          paddingBottom: "12px",
        }}>
          📚 Admin Panel
        </h2>
        <p style={sideItem("books")} onClick={() => setActiveTab("books")}>
          📚 Books
        </p>
        <p style={sideItem("users")} onClick={() => setActiveTab("users")}>
          👤 Users
        </p>
        <p style={sideItem("requests")} onClick={() => setActiveTab("requests")}>
          📩 Requests
        </p>
        <button 
          onClick={logout} 
          style={{ 
            marginTop: "40px", 
            width: "100%", 
            padding: "14px",
            background: theme.chestnut,
            color: theme.ivory,
            border: "none",
            borderRadius: "8px",
            fontSize: "16px",
            fontWeight: "600",
            cursor: "pointer",
            transition: "all 0.3s ease",
            boxShadow: "0 4px 12px rgba(139,69,19,0.3)",
          }}
          onMouseOver={(e) => {
            e.target.style.background = theme.cognac;
            e.target.style.transform = "translateY(-2px)";
          }}
          onMouseOut={(e) => {
            e.target.style.background = theme.chestnut;
            e.target.style.transform = "none";
          }}
        >
          🚪 Logout
        </button>
      </div>

      {/* MAIN */}
      <div style={{ 
        flex: 1, 
        padding: "24px", 
        overflowY: "auto",
        display: "flex",
        flexDirection: "column",
      }}>
        <div style={{
          marginBottom: "32px",
        }}>
          <h1 style={{
            fontSize: "32px",
            margin: "0 0 16px 0",
            color: theme.espresso,
            fontWeight: "700",
          }}>
            📊 Admin Dashboard
          </h1>
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "20px",
          }}>
            <div style={{
              background: theme.ivory,
              padding: "24px",
              borderRadius: "12px",
              boxShadow: "0 8px 24px rgba(0,0,0,0.1)",
              border: `1px solid ${theme.sand}`,
            }}>
              <h3 style={{ color: theme.coffee, margin: "0 0 8px 0", fontSize: "14px" }}>Total Books</h3>
              <p style={{ fontSize: "28px", fontWeight: "700", color: theme.espresso, margin: 0}}>
                {stats.totalBooks}
              </p>
            </div>
            <div style={{
              background: theme.ivory,
              padding: "24px",
              borderRadius: "12px",
              boxShadow: "0 8px 24px rgba(0,0,0,0.1)",
              border: `1px solid ${theme.sand}`,
            }}>
              <h3 style={{ color: theme.coffee, margin: "0 0 8px 0", fontSize: "14px" }}>Books Rented</h3>
              <p style={{ fontSize: "28px", fontWeight: "700", color: theme.cognac, margin: 0 }}>
                {stats.rentedBooks}
              </p>
            </div>
            <div style={{
              background: theme.ivory,
              padding: "24px",
              borderRadius: "12px",
              boxShadow: "0 8px 24px rgba(0,0,0,0.1)",
              border: `1px solid ${theme.sand}`,
            }}>
              <h3 style={{ color: theme.coffee, margin: "0 0 8px 0", fontSize: "14px" }}>Books Available</h3>
              <p style={{ fontSize: "28px", fontWeight: "700", color: theme.success, margin: 0 }}>
                {stats.availableBooks}
              </p>
            </div>
            <div style={{
              background: theme.ivory,
              padding: "24px",
              borderRadius: "12px",
              boxShadow: "0 8px 24px rgba(0,0,0,0.1)",
              border: `1px solid ${theme.sand}`,
            }}>
              <h3 style={{ color: theme.coffee, margin: "0 0 8px 0", fontSize: "14px" }}>Total Users</h3>
              <p style={{ fontSize: "28px", fontWeight: "700", color: theme.coffee, margin: 0 }}>
                {stats.totalUsers}
              </p>
            </div>
          </div>
        </div>

        {/* CONTENT AREA */}
        <div style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
        }}>
          {/* BOOKS TAB */}
          {activeTab === "books" && (
            <div style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
            }}>
              <button 
                onClick={() => setShowForm(true)}
                style={{
                  background: theme.cognac,
                  color: theme.ivory,
                  border: "none",
                  padding: "12px 24px",
                  borderRadius: "8px",
                  fontSize: "16px",
                  fontWeight: "600",
                  cursor: "pointer",
                  marginBottom: "24px",
                  boxShadow: "0 4px 12px rgba(198,142,74,0.4)",
                  transition: "all 0.3s ease",
                  alignSelf: "flex-start",
                }}
              >
                ➕ Add Book
              </button>

              {showForm && (
                <form onSubmit={handleAddBook} style={{ 
                  background: theme.ivory,
                  padding: "24px",
                  borderRadius: "12px",
                  boxShadow: "0 8px 24px rgba(0,0,0,0.1)",
                  marginBottom: "24px",
                  display: "flex", 
                  flexDirection: "column", 
                  gap: "16px", 
                  maxWidth: "500px" 
                }}>
                  {Object.keys(newBook).map(
                    (key) =>
                      key !== "isRented" && (
                        key === "description" ? (
                          <textarea
                            key={key}
                            placeholder={key.charAt(0).toUpperCase() + key.slice(1)}
                            value={newBook[key]}
                            onChange={(e) => setNewBook({ ...newBook, [key]: e.target.value })}
                            style={{
                              padding: "12px",
                              border: `1px solid ${theme.coffee}`,
                              borderRadius: "8px",
                              fontSize: "14px",
                              resize: "vertical",
                              minHeight: "80px",
                            }}
                          />
                        ) : (
                          <input
                            key={key}
                            placeholder={key.charAt(0).toUpperCase() + key.slice(1)}
                            value={newBook[key]}
                            onChange={(e) => setNewBook({ ...newBook, [key]: e.target.value })}
                            style={{
                              padding: "12px",
                              border: `1px solid ${theme.coffee}`,
                              borderRadius: "8px",
                              fontSize: "14px",
                            }}
                          />
                        )
                      )
                  )}
                  <div style={{ display: "flex", gap: "12px" }}>
                    <button 
                      type="submit"
                      style={{
                        flex: 1,
                        background: theme.cognac,
                        color: theme.ivory,
                        border: "none",
                        padding: "12px",
                        borderRadius: "8px",
                        fontWeight: "600",
                      }}
                    >
                      💾 Save
                    </button>
                    <button 
                      type="button" 
                      onClick={cancelAddBook}
                      style={{
                        flex: 1,
                        background: "transparent",
                        color: theme.coffee,
                        border: `1px solid ${theme.coffee}`,
                        padding: "12px",
                        borderRadius: "8px",
                        fontWeight: "600",
                      }}
                    >
                      ❌ Cancel
                    </button>
                  </div>
                </form>
              )}

              <div style={{
                flex: 1,
                background: theme.ivory,
                borderRadius: "12px",
                boxShadow: "0 8px 24px rgba(0,0,0,0.1)",
                overflow: "hidden",
                display: "flex",
                flexDirection: "column",
                minHeight: 0,
              }}>
                <div style={{
                  overflow: "auto",
                  flex: 1,
                }}>
                  <table style={{
                    width: "100%",
                    borderCollapse: "collapse",
                    minWidth: "1200px",
                  }}>
                    <thead>
                      <tr style={{ background: theme.sand }}>
                        <th style={{
                          padding: "16px",
                          textAlign: "left",
                          color: theme.espresso,
                          fontWeight: "600",
                          borderBottom: `2px solid ${theme.cognac}`,
                        }}>Title</th>
                        <th style={{
                          padding: "16px",
                          textAlign: "left",
                          color: theme.espresso,
                          fontWeight: "600",
                        borderBottom: `2px solid ${theme.cognac}`,
                        }}>Author</th>
                        <th style={{
                          padding: "16px",
                          textAlign: "left",
                          color: theme.espresso,
                          fontWeight: "600",
                          borderBottom: `2px solid ${theme.cognac}`,
                        }}>Year</th>
                        <th style={{
                          padding: "16px",
                          textAlign: "left",
                          color: theme.espresso,
                          fontWeight: "600",
                          borderBottom: `2px solid ${theme.cognac}`,
                        }}>Genre</th>
                        <th style={{
                          padding: "16px",
                          textAlign: "left",
                          color: theme.espresso,
                          fontWeight: "600",
                          borderBottom: `2px solid ${theme.cognac}`,
                        }}>ISBN</th>
                        <th style={{
                          padding: "16px",
                          textAlign: "left",
                          color: theme.espresso,
                          fontWeight: "600",
                          borderBottom: `2px solid ${theme.cognac}`,
                        }}>Description</th>
                        <th style={{
                          padding: "16px",
                          textAlign: "left",
                          color: theme.espresso,
                          fontWeight: "600",
                          borderBottom: `2px solid ${theme.cognac}`,
                        }}>Cover</th>
                        <th style={{
                          padding: "16px",
                          textAlign: "left",
                          color: theme.espresso,
                          fontWeight: "600",
                          borderBottom: `2px solid ${theme.cognac}`,
                        }}>Status</th>
                        <th style={{
                          padding: "16px",
                          textAlign: "left",
                          color: theme.espresso,
                          fontWeight: "600",
                          borderBottom: `2px solid ${theme.cognac}`,
                        }}>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {books.map((b) => {
                        const isEdit = editingBookId === b._id;
                        return (
                          <tr key={b._id} style={{
                            background: theme.ivory,
                            borderBottom: `1px solid ${theme.coffee}`,
                            transition: "background 0.2s ease",
                          }}>
                            {["title","author","year","genre","isbn","description","cover"].map((f) => (
                              <td key={f} style={{ padding: "16px", verticalAlign: "top" }}>
                                {isEdit ? (
                                  f === "description" ? (
                                    <textarea
                                      value={editedBook[f] || b[f]}
                                      onChange={(e) => setEditedBook({ ...editedBook, [f]: e.target.value })}
                                      style={{
                                        width: "100%",
                                        padding: "8px",
                                        border: `1px solid ${theme.sand}`,
                                        borderRadius: "6px",
                                        fontSize: "14px",
                                        resize: "vertical",
                                      }}
                                    />
                                  ) : (
                                    <input
                                      value={editedBook[f] || b[f]}
                                      onChange={(e) => setEditedBook({ ...editedBook, [f]: e.target.value })}
                                      style={{
                                        width: "100%",
                                        padding: "8px",
                                        border: `1px solid ${theme.sand}`,
                                        borderRadius: "6px",
                                        fontSize: "14px",
                                      }}
                                    />
                                  )
                                ) : f === "cover" ? (
                                  <img src={b.cover} alt="" style={{
                                    width: "60px",
                                    height: "80px",
                                    objectFit: "cover",
                                    borderRadius: "6px",
                                    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                                  }} />
                                ) : (
                                  <span style={{ color: theme.espresso, fontSize: "14px" }}>{b[f]}</span>
                                )}
                              </td>
                            ))}
                            <td style={{ padding: "16px", verticalAlign: "middle" }}>
                              {b.isRented ? (
                                <span style={{
                                  color: theme.danger, 
                                  fontWeight: "700",
                                  fontSize: "14px",
                                  padding: "6px 12px",
                                  background: `${theme.danger}20`,
                                  borderRadius: "20px",
                                }}>
                                  🔴 Not Available
                                </span>
                              ) : (
                                <span style={{
                                  color: theme.success, 
                                  fontWeight: "700",
                                  fontSize: "14px",
                                  padding: "6px 12px",
                                  background: `${theme.success}20`,
                                  borderRadius: "20px",
                                }}>
                                  🟢 Available
                                </span>
                              )}
                            </td>
                            <td style={{ padding: "16px", verticalAlign: "middle" }}>
                              {isEdit ? (
                                <>
                                  <button 
                                    onClick={() => saveEditedBook(b._id)}
                                    style={{
                                      background: theme.cognac,
                                      color: theme.ivory,
                                      border: "none",
                                      padding: "8px 16px",
                                      borderRadius: "6px",
                                      marginRight: "8px",
                                      fontSize: "14px",
                                      cursor: "pointer",
                                    }}
                                  >
                                    💾 Save
                                  </button>
                                  <button 
                                    onClick={() => setEditingBookId(null)}
                                    style={{
                                      background: "transparent",
                                      color: theme.coffee,
                                      border: `1px solid ${theme.coffee}`,
                                      padding: "8px 16px",
                                      borderRadius: "6px",
                                      fontSize: "14px",
                                      cursor: "pointer",
                                    }}
                                  >
                                    ❌ Cancel
                                  </button>
                                </>
                              ) : (
                                <>
                                  <button 
                                    onClick={() => {
                                      setEditingBookId(b._id);
                                      setEditedBook({ ...b });
                                    }}
                                    style={{
                                      background: theme.sand,
                                      color: theme.espresso,
                                      border: "none",
                                      padding: "8px 16px",
                                      borderRadius: "6px",
                                      marginRight: "8px",
                                      fontSize: "14px",
                                      cursor: "pointer",
                                    }}
                                  >
                                    ✏️ Edit
                                  </button>
                                  <button 
                                    onClick={() => deleteBook(b._id)}
                                    style={{
                                      background: theme.danger,
                                      color: theme.ivory,
                                      border: "none",
                                      padding: "8px 16px",
                                      borderRadius: "6px",
                                      fontSize: "14px",
                                      cursor: "pointer",
                                    }}
                                  >
                                    🗑️ Delete
                                  </button>
                                </>
                              )}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* USERS TAB - WITH BLOCK FEATURE */}
          {activeTab === "users" && (
            <div style={{
              flex: 1,
              background: theme.ivory,
              borderRadius: "12px",
              boxShadow: "0 8px 24px rgba(0,0,0,0.1)",
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
              minHeight: 0,
            }}>
              <div style={{
                background: theme.sand,
                padding: "20px 24px",
                color: theme.espresso,
                borderBottom: `2px solid ${theme.cognac}`,
              }}>
                <h2 style={{ 
                  margin: 0, 
                  fontSize: "24px", 
                  fontWeight: "700",
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                }}>
                  👤 Users Management
                  <span style={{
                    background: theme.cognac,
                    color: theme.ivory,
                    padding: "4px 12px",
                    borderRadius: "20px",
                    fontSize: "14px",
                    fontWeight: "600",
                  }}>
                    {users.length} users
                  </span>
                </h2>
              </div>
              <div style={{ 
                flex: 1, 
                overflow: "auto",
                position: "relative",
              }}>
                <table style={{ 
                  width: "100%", 
                  borderCollapse: "collapse",
                  minWidth: "1000px",
                }}>
                  <thead>
                    <tr style={{ 
                      background: theme.cognac, 
                      color: theme.ivory,
                      position: "sticky",
                      top: 0,
                      zIndex: 10,
                    }}>
                      <th style={{ 
                        padding: "20px", 
                        textAlign: "left", 
                        fontWeight: "700",
                        fontSize: "16px",
                      }}>
                        Name
                      </th>
                      <th style={{ 
                        padding: "20px", 
                        textAlign: "left", 
                        fontWeight: "700",
                        fontSize: "16px",
                      }}>
                        Email
                      </th>
                      <th style={{ 
                        padding: "20px", 
                        textAlign: "center", 
                        fontWeight: "700",
                        fontSize: "16px",
                      }}>
                        Status
                      </th>
                      <th style={{ 
                        padding: "20px", 
                        textAlign: "center", 
                        fontWeight: "700",
                        fontSize: "16px",
                      }}>
                        Joined
                      </th>
                      <th style={{ 
                        padding: "20px", 
                        textAlign: "center", 
                        fontWeight: "700",
                        fontSize: "16px",
                      }}>
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((u) => (
                      <tr key={u._id} style={{ 
                        borderBottom: `1px solid ${theme.coffee}20`,
                        transition: "background 0.2s ease",
                      }}>
                        <td style={{ 
                          padding: "20px", 
                          color: theme.espresso,
                          fontWeight: "500",
                          fontSize: "15px",
                        }}>
                          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                            <div style={{
                              width: "40px",
                              height: "40px",
                              borderRadius: "50%",
                              background: u.isBlocked ? theme.danger : theme.sand,
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              color: theme.ivory,
                              fontWeight: "600",
                              fontSize: "16px",
                            }}>
                              {u.name?.charAt(0).toUpperCase() || "U"}
                            </div>
                            {u.name}
                          </div>
                        </td>
                        <td style={{ 
                          padding: "20px", 
                          color: theme.coffee,
                          fontSize: "14px"
                        }}>
                          {u.email}
                        </td>
                        <td style={{ 
                          padding: "20px", 
                          textAlign: "center"
                        }}>
                          {u.isBlocked ? (
                            <span style={{
                              background: `${theme.danger}20`,
                              color: theme.danger,
                              padding: "8px 16px",
                              borderRadius: "20px",
                              fontWeight: "600",
                              fontSize: "14px",
                            }}>
                              🚫 Blocked
                            </span>
                          ) : (
                            <span style={{
                              background: `${theme.success}20`,
                              color: theme.success,
                              padding: "8px 16px",
                              borderRadius: "20px",
                              fontWeight: "600",
                              fontSize: "14px",
                            }}>
                              ✅ Active
                            </span>
                          )}
                        </td>
                        <td style={{ 
                          padding: "20px", 
                          textAlign: "center",
                          color: theme.coffee,
                          fontSize: "14px"
                        }}>
                          <div style={{
                            background: `${theme.cognac}15`,
                            padding: "8px 16px",
                            borderRadius: "20px",
                            display: "inline-block",
                          }}>
                            {u.createdAt ? new Date(u.createdAt).toLocaleDateString('en-US', {
                              year: 'numeric',
                              month: 'short',
                              day: 'numeric'
                            }) : 'N/A'}
                          </div>
                        </td>
                        <td style={{ 
                          padding: "20px", 
                          textAlign: "center",
                          display: "flex",
                          gap: "8px",
                          justifyContent: "center"
                        }}>
                          <button 
                            onClick={() => toggleBlockUser(u._id, u.isBlocked || false)}
                            style={{
                              background: u.isBlocked ? theme.success : theme.danger,
                              color: theme.ivory,
                              border: "none",
                              padding: "10px 20px",
                              borderRadius: "8px",
                              fontSize: "14px",
                              fontWeight: "600",
                              cursor: "pointer",
                              boxShadow: "0 4px 12px rgba(217,143,143,0.4)",
                              transition: "all 0.3s ease",
                              display: "flex",
                              alignItems: "center",
                              gap: "6px",
                            }}
                            onMouseOver={(e) => {
                              e.target.style.background = u.isBlocked ? "#8BBF7A" : "#C05656";
                              e.target.style.transform = "translateY(-2px)";
                            }}
                            onMouseOut={(e) => {
                              e.target.style.background = u.isBlocked ? theme.success : theme.danger;
                              e.target.style.transform = "none";
                            }}
                          >
                            {u.isBlocked ? "✅ Unblock" : "🚫 Block"}
                          </button>
                          <button 
                            onClick={() => deleteUser(u._id)}
                            style={{
                              background: theme.danger,
                              color: theme.ivory,
                              border: "none",
                              padding: "10px 20px",
                              borderRadius: "8px",
                              fontSize: "14px",
                              fontWeight: "600",
                              cursor: "pointer",
                              boxShadow: "0 4px 12px rgba(217,143,143,0.4)",
                              transition: "all 0.3s ease",
                              display: "flex",
                              alignItems: "center",
                              gap: "8px",
                            }}
                            onMouseOver={(e) => {
                              e.target.style.background = "#C05656";
                              e.target.style.transform = "translateY(-2px)";
                            }}
                            onMouseOut={(e) => {
                              e.target.style.background = theme.danger;
                              e.target.style.transform = "none";
                            }}
                          >
                            🗑️ Delete User
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {users.length === 0 && (
                  <div style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    padding: "60px 20px",
                    color: theme.coffee,
                  }}>
                    <div style={{
                      fontSize: "48px",
                      marginBottom: "20px",
                      opacity: 0.5,
                    }}>
                      👥
                    </div>
                    <h3 style={{ margin: "0 0 10px 0", fontSize: "20px" }}>
                      No Users Found
                    </h3>
                    <p style={{ margin: 0, fontSize: "14px" }}>
                      There are no users registered in the system yet.
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* REQUESTS TAB */}
          {activeTab === "requests" && (
            <div style={{
              flex: 1,
              background: theme.ivory,
              borderRadius: "12px",
              boxShadow: "0 8px 24px rgba(0,0,0,0.1)",
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
              minHeight: 0,
            }}>
              <div style={{
                background: theme.sand,
                padding: "30px 24px",
                color: theme.espresso,
                borderBottom: `2px solid ${theme.cognac}`,
              }}>
                <h2 style={{ 
                  margin: 0, 
                  fontSize: "24px", 
                  fontWeight: "700",
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                }}>
                  📩 Rent Requests
                  <span style={{
                    background: theme.cognac,
                    color: theme.ivory,
                    padding: "4px 12px",
                    borderRadius: "20px",
                    fontSize: "14px",
                    fontWeight: "600",
                  }}>
                    {requests.length} requests
                  </span>
                </h2>
              </div>
              <div style={{ 
                flex: 1, 
                overflow: "auto",
                position: "relative",
              }}>
                <table style={{ 
                  width: "100%", 
                  borderCollapse: "collapse",
                  minWidth: "1000px",
                }}>
                  <thead>
                    <tr style={{ 
                      background: theme.cognac, 
                      color: theme.ivory,
                      position: "sticky",
                      top: 0,
                      zIndex: 10,
                    }}>
                      <th style={{ 
                        padding: "20px", 
                        textAlign: "left", 
                        fontWeight: "700",
                        fontSize: "16px",
                      }}>
                        User
                      </th>
                      <th style={{ 
                        padding: "20px", 
                        textAlign: "left", 
                        fontWeight: "700",
                        fontSize: "16px",
                      }}>
                        Book Title
                      </th>
                      <th style={{ 
                        padding: "20px", 
                        textAlign: "center", 
                        fontWeight: "700",
                        fontSize: "16px",
                      }}>
                        Status
                      </th>
                      <th style={{ 
                        padding: "20px", 
                        textAlign: "center", 
                        fontWeight: "700",
                        fontSize: "16px",
                      }}>
                        Date
                      </th>
                      <th style={{ 
                        padding: "20px", 
                        textAlign: "center", 
                        fontWeight: "700",
                        fontSize: "16px",
                      }}>
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {requests.map((r) => (
                      <tr key={r._id} style={{ 
                        borderBottom: `1px solid ${theme.coffee}20`,
                        transition: "background 0.2s ease",
                      }}>
                        <td style={{ 
                          padding: "20px", 
                          color: theme.espresso,
                          fontWeight: "500"
                        }}>
                          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                            <div style={{
                              width: "40px",
                              height: "40px",
                              borderRadius: "50%",
                              background: theme.sand,
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              color: theme.espresso,
                              fontWeight: "600",
                              fontSize: "16px",
                            }}>
                              {r.userName?.charAt(0).toUpperCase() || "U"}
                            </div>
                            {r.userName}
                          </div>
                        </td>
                        <td style={{ 
                          padding: "20px", 
                          color: theme.coffee,
                          fontSize: "14px"
                        }}>
                          <div style={{ 
                            display: "flex", 
                            alignItems: "center", 
                            gap: "12px" 
                          }}>
                            <div style={{
                              width: "40px",
                              height: "50px",
                              borderRadius: "4px",
                              background: `${theme.coffee}20`,
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              color: theme.coffee,
                              fontSize: "20px",
                            }}>
                              📚
                            </div>
                            <span style={{ fontWeight: "500" }}>{r.bookTitle}</span>
                          </div>
                        </td>
                        <td style={{ 
                          padding: "20px", 
                          textAlign: "center"
                        }}>
                          <span style={{
                            background: r.status === "accepted" ? `${theme.success}20` : 
                                      r.status === "rejected" ? `${theme.danger}20` : `${theme.sand}20`,
                            color: r.status === "accepted" ? theme.success : 
                                  r.status === "rejected" ? theme.danger : theme.cognac,
                            padding: "8px 16px",
                            borderRadius: "20px",
                            fontWeight: "600",
                            fontSize: "14px",
                          }}>
                            {r.status === "accepted" ? "✅ Accepted" : 
                             r.status === "rejected" ? "❌ Rejected" : "⏳ Pending"}
                          </span>
                        </td>
                        <td style={{ 
                          padding: "20px", 
                          textAlign: "center",
                          color: theme.coffee,
                          fontSize: "14px"
                        }}>
                          <div style={{
                            background: `${theme.cognac}15`,
                            padding: "8px 16px",
                            borderRadius: "20px",
                            display: "inline-block",
                          }}>
                            {r.createdAt ? new Date(r.createdAt).toLocaleDateString('en-US', {
                              year: 'numeric',
                              month: 'short',
                              day: 'numeric'
                            }) : 'N/A'}
                          </div>
                        </td>
                        <td style={{ 
                          padding: "20px", 
                          textAlign: "center"
                        }}>
                          {r.status === "pending" && (
                            <>
                              <button 
                                onClick={() => acceptRequest(r._id, r.bookId, r.userId, r.bookTitle)}
                                style={{
                                  background: theme.success,
                                  color: theme.ivory,
                                  border: "none",
                                  padding: "10px 20px",
                                  borderRadius: "8px",
                                  fontSize: "14px",
                                  fontWeight: "600",
                                  cursor: "pointer",
                                  marginRight: "8px",
                                  boxShadow: "0 4px 12px rgba(168,196,160,0.4)",
                                }}
                              >
                                ✅ Accept
                              </button>
                              <button 
                                onClick={() => rejectRequest(r._id, r.userId, r.bookTitle)}
                                style={{
                                  background: theme.danger,
                                  color: theme.ivory,
                                  border: "none",
                                  padding: "10px 20px",
                                  borderRadius: "8px",
                                  fontSize: "14px",
                                  fontWeight: "600",
                                  cursor: "pointer",
                                  boxShadow: "0 4px 12px rgba(217,143,143,0.4)",
                                }}
                              >
                                ❌ Reject
                              </button>
                            </>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {requests.length === 0 && (
                  <div style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    padding: "60px 20px",
                    color: theme.coffee,
                  }}>
                    <div style={{
                      fontSize: "48px",
                      marginBottom: "20px",
                      opacity: 0.5,
                    }}>
                      📭
                    </div>
                    <h3 style={{ margin: "0 0 10px 0", fontSize: "20px" }}>
                      No Requests
                    </h3>
                    <p style={{ margin: 0, fontSize: "14px" }}>
                      No rent requests at the moment.
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
