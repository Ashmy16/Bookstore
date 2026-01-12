import React, { useState } from "react";
import axios from "axios";
import Navbar from "./Navbar";

// Modern Horizontal Sand & Cognac Theme - Compact
const theme = {
  ivory: "#FDFAF5",
  parchment: "#F8F1E9", 
  sand100: "#F2EDE3",
  sand300: "#EDE4D9",
  sand400: "#E3DCCA", 
  sand500: "#D9CDB9",
  cognac100: "#D4B090",
  cognac200: "#C59E7A",
  cognac300: "#B68A68",
  cognac400: "#A7765A",
  cognac500: "#8E6350",
  chestnut: "#8B4513",
  coffee: "#6F4E37",
  espresso: "#3D2B1F",
  gold: "#D4AF37",
  shadowLight: "rgba(217, 205, 185, 0.25)",
  shadowMedium: "rgba(182, 138, 104, 0.2)",
  shadowDark: "rgba(61, 43, 31, 0.18)"
};

const Profile = () => {
  const storedUser = JSON.parse(localStorage.getItem("user"));
  const [user, setUser] = useState(storedUser);
  const [editMode, setEditMode] = useState(false);
  const [loading, setLoading] = useState(false);

  if (!user) {
    return (
      <div style={{
        background: `linear-gradient(135deg, ${theme.sand300} 0%, ${theme.ivory} 70%, ${theme.parchment} 100%)`,
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "40px 20px"
      }}>
        <Navbar />
        <div style={{
          background: `linear-gradient(145deg, ${theme.ivory}, ${theme.parchment})`,
          padding: "35px 30px",
          borderRadius: "20px",
          border: `1px solid ${theme.sand400}`,
          boxShadow: `0 20px 50px ${theme.shadowDark}`,
          textAlign: "center",
          maxWidth: "340px",
          width: "100%"
        }}>
          <div style={{
            width: "70px",
            height: "70px",
            background: `linear-gradient(135deg, ${theme.cognac300}, ${theme.cognac400})`,
            borderRadius: "50%",
            margin: "0 auto 18px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "28px",
            color: theme.ivory
          }}>
            👤
          </div>
          <h2 style={{
            color: theme.espresso,
            fontSize: "24px",
            margin: 0,
            fontWeight: "700"
          }}>
            No user logged in
          </h2>
        </div>
      </div>
    );
  }

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    setLoading(true);
    try {
      const res = await axios.put(
        `http://localhost:5000/api/profile/${user.id}`,
        user
      );
      localStorage.setItem("user", JSON.stringify(res.data.user));
      setUser(res.data.user);
      setEditMode(false);
      alert("✅ Profile updated successfully!");
    } catch (err) {
      alert("❌ Update failed");
    } finally {
      setLoading(false);
    }
  };

  const toggleEditMode = () => {
    setEditMode(!editMode);
  };

  return (
    <div style={{
      background: `linear-gradient(135deg, ${theme.sand300} 0%, ${theme.ivory} 40%, ${theme.parchment} 100%)`,
      minHeight: "100vh",
      width: "100vw",
      display: "flex",
      flexDirection: "column"
    }}>
      <Navbar />
      
      <div style={{
        flex: 1,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "60px 30px",
        gap: "30px"
      }}>
        {/* LEFT: Compact Hero Profile Card - UNCHANGED */}
        <div style={{
          flex: "0 0 340px",
          height: "480px",
          background: `linear-gradient(145deg, rgba(253, 250, 245, 0.95), rgba(248, 241, 233, 0.9))`,
          borderRadius: "24px",
          padding: "40px 30px",
          boxShadow: `0 30px 80px ${theme.shadowDark}`,
          border: `1px solid ${theme.sand400}`,
          backdropFilter: "blur(20px)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          position: "relative",
          overflow: "hidden"
        }}>
          <div style={{
            width: "110px",
            height: "110px",
            borderRadius: "50%",
            background: `conic-gradient(from 0deg at 20% 20%, ${theme.cognac300}, ${theme.cognac400}, ${theme.gold}, ${theme.cognac200})`,
            marginBottom: "25px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "40px",
            color: theme.ivory,
            boxShadow: `0 20px 45px ${theme.shadowDark}`,
            border: `4px solid ${theme.ivory}`
          }}>
            {user.name?.[0]?.toUpperCase() || "U"}
          </div>

          <div style={{ marginBottom: "30px" }}>
            <h1 style={{
              color: theme.espresso,
              fontSize: "28px",
              fontWeight: "800",
              margin: "0 0 10px 0",
              background: `linear-gradient(135deg, ${theme.espresso}, ${theme.chestnut})`,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              lineHeight: "1.1"
            }}>
              {user.name}
            </h1>
            <div style={{
              background: `linear-gradient(135deg, ${theme.cognac100}15, ${theme.sand400}20)`,
              padding: "12px 24px",
              borderRadius: "20px",
              border: `1px solid ${theme.sand400}`,
              marginBottom: "20px"
            }}>
              <p style={{
                color: theme.cognac400,
                fontSize: "16px",
                fontWeight: "600",
                margin: 0
              }}>
                {user.place || "Location"}
              </p>
            </div>
          </div>

          <div style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "16px",
            width: "100%",
            marginBottom: "30px"
          }}>
            <div style={{
              padding: "22px 15px",
              background: `linear-gradient(145deg, ${theme.ivory}, ${theme.parchment})`,
              borderRadius: "16px",
              border: `1px solid ${theme.sand400}`,
              textAlign: "center",
              boxShadow: `0 12px 30px ${theme.shadowLight}`
            }}>
              <div style={{
                fontSize: "26px",
                fontWeight: "800",
                color: theme.cognac400,
                marginBottom: "6px"
              }}>
                {user.age || "--"}
              </div>
              <div style={{
                fontSize: "13px",
                color: theme.coffee,
                fontWeight: "700",
                textTransform: "uppercase",
                letterSpacing: "0.8px"
              }}>
                Age
              </div>
            </div>
            <div style={{
              padding: "22px 15px",
              background: `linear-gradient(145deg, ${theme.ivory}, ${theme.parchment})`,
              borderRadius: "16px",
              border: `1px solid ${theme.sand400}`,
              textAlign: "center",
              boxShadow: `0 12px 30px ${theme.shadowLight}`
            }}>
              <div style={{
                fontSize: "26px",
                fontWeight: "800",
                color: theme.cognac400,
                marginBottom: "6px"
              }}>
                {user.education?.split(" ")[0] || "--"}
              </div>
              <div style={{
                fontSize: "13px",
                color: theme.coffee,
                fontWeight: "700",
                textTransform: "uppercase",
                letterSpacing: "0.8px"
              }}>
                Education
              </div>
            </div>
          </div>

          <button 
            onClick={toggleEditMode}
            disabled={loading}
            style={{
              width: "100%",
              padding: "16px 24px",
              background: `linear-gradient(135deg, ${theme.cognac300}, ${theme.cognac400})`,
              color: theme.ivory,
              border: "none",
              borderRadius: "16px",
              fontSize: "15px",
              fontWeight: "700",
              cursor: "pointer",
              boxShadow: `0 12px 35px ${theme.shadowDark}`,
              transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)"
            }}
            onMouseOver={(e) => {
              if (!loading) {
                e.target.style.transform = "translateY(-3px)";
                e.target.style.boxShadow = `0 20px 45px ${theme.shadowDark}`;
              }
            }}
            onMouseOut={(e) => {
              e.target.style.transform = "translateY(0)";
              e.target.style.boxShadow = `0 12px 35px ${theme.shadowDark}`;
            }}
          >
            {editMode ? "✕ Cancel Edit" : "✏️ Edit Profile"}
          </button>
        </div>

        {/* RIGHT: WIDER Profile Details Card */}
        <div style={{
          flex: "0 0 520px",        // FIXED WIDTH: More specific control
          maxWidth: "520px",        // Wider: 460px → 520px (+60px to right)
          height: "480px",
          background: `linear-gradient(145deg, rgba(253, 250, 245, 0.95), rgba(248, 241, 233, 0.9))`,
          borderRadius: "24px",
          padding: "45px 50px",     // Extra horizontal padding for width
          boxShadow: `0 30px 80px ${theme.shadowDark}`,
          border: `1px solid ${theme.sand400}`,
          backdropFilter: "blur(20px)",
          overflow: "hidden",
          position: "relative"
        }}>
          <div style={{
            position: "absolute",
            top: 0,
            left: "50%",
            transform: "translateX(-50%)",
            width: "100px",          // Wider accent bar
            height: "4px",
            background: `linear-gradient(90deg, ${theme.cognac200}, ${theme.gold}, ${theme.cognac400})`,
            borderRadius: "2px"
          }} />
          
          <h2 style={{
            color: theme.espresso,
            fontSize: "24px",
            fontWeight: "800",
            margin: "0 0 40px 0",
            textAlign: "center",
            background: `linear-gradient(135deg, ${theme.espresso}, ${theme.chestnut})`,
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent"
          }}>
            Profile Details
          </h2>

          <div style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "22px",             // Slightly more gap for wider form
            marginBottom: "28px"
          }}>
            <div>
              <label style={{
                display: "block",
                fontSize: "13px",
                fontWeight: "700",
                color: theme.espresso,
                textTransform: "uppercase",
                marginBottom: "12px",
                letterSpacing: "0.6px"
              }}>
                Email
              </label>
              <input
                name="email"
                value={user.email || ""}
                disabled
                style={{
                  width: "100%",
                  padding: "16px 20px",
                  borderRadius: "14px",
                  border: `1px solid ${theme.sand400}`,
                  background: theme.ivory,
                  fontSize: "15px",
                  color: theme.espresso,
                  fontWeight: "500",
                  boxShadow: `0 6px 20px ${theme.shadowLight}`
                }}
              />
            </div>
            <div>
              <label style={{
                display: "block",
                fontSize: "13px",
                fontWeight: "700",
                color: theme.espresso,
                textTransform: "uppercase",
                marginBottom: "12px",
                letterSpacing: "0.6px"
              }}>
                Phone
              </label>
              <input
                name="phone"
                value={user.phone || ""}
                disabled={!editMode}
                onChange={handleChange}
                style={{
                  width: "100%",
                  padding: "16px 20px",
                  borderRadius: "14px",
                  border: editMode ? `2px solid ${theme.cognac300}` : `1px solid ${theme.sand400}`,
                  background: editMode ? theme.parchment : theme.ivory,
                  fontSize: "15px",
                  color: theme.espresso,
                  fontWeight: "500",
                  boxShadow: editMode ? `0 10px 30px ${theme.shadowMedium}` : `0 6px 20px ${theme.shadowLight}`,
                  transition: "all 0.3s ease"
                }}
              />
            </div>
          </div>

          <div style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "22px",
            marginBottom: "38px"
          }}>
            <div>
              <label style={{
                display: "block",
                fontSize: "13px",
                fontWeight: "700",
                color: theme.espresso,
                textTransform: "uppercase",
                marginBottom: "12px",
                letterSpacing: "0.6px"
              }}>
                Age
              </label>
              <input
                name="age"
                value={user.age || ""}
                disabled={!editMode}
                onChange={handleChange}
                style={{
                  width: "100%",
                  padding: "16px 20px",
                  borderRadius: "14px",
                  border: editMode ? `2px solid ${theme.cognac300}` : `1px solid ${theme.sand400}`,
                  background: editMode ? theme.parchment : theme.ivory,
                  fontSize: "15px",
                  color: theme.espresso,
                  fontWeight: "500",
                  boxShadow: editMode ? `0 10px 30px ${theme.shadowMedium}` : `0 6px 20px ${theme.shadowLight}`,
                  transition: "all 0.3s ease"
                }}
              />
            </div>
            <div>
              <label style={{
                display: "block",
                fontSize: "13px",
                fontWeight: "700",
                color: theme.espresso,
                textTransform: "uppercase",
                marginBottom: "12px",
                letterSpacing: "0.6px"
              }}>
                Education
              </label>
              <input
                name="education"
                value={user.education || ""}
                disabled={!editMode}
                onChange={handleChange}
                style={{
                  width: "100%",
                  padding: "16px 20px",
                  borderRadius: "14px",
                  border: editMode ? `2px solid ${theme.cognac300}` : `1px solid ${theme.sand400}`,
                  background: editMode ? theme.parchment : theme.ivory,
                  fontSize: "15px",
                  color: theme.espresso,
                  fontWeight: "500",
                  boxShadow: editMode ? `0 10px 30px ${theme.shadowMedium}` : `0 6px 20px ${theme.shadowLight}`,
                  transition: "all 0.3s ease"
                }}
              />
            </div>
          </div>

          <div style={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: "22px"
          }}>
            <div>
              <label style={{
                display: "block",
                fontSize: "13px",
                fontWeight: "700",
                color: theme.espresso,
                textTransform: "uppercase",
                marginBottom: "12px",
                letterSpacing: "0.6px"
              }}>
                Location
              </label>
              <input
                name="place"
                value={user.place || ""}
                disabled={!editMode}
                onChange={handleChange}
                style={{
                  width: "100%",
                  padding: "16px 20px",
                  borderRadius: "14px",
                  border: editMode ? `2px solid ${theme.cognac300}` : `1px solid ${theme.sand400}`,
                  background: editMode ? theme.parchment : theme.ivory,
                  fontSize: "15px",
                  color: theme.espresso,
                  fontWeight: "500",
                  boxShadow: editMode ? `0 10px 30px ${theme.shadowMedium}` : `0 6px 20px ${theme.shadowLight}`,
                  transition: "all 0.3s ease"
                }}
              />
            </div>
          </div>

          {editMode && (
            <button 
              onClick={handleSave}
              disabled={loading}
              style={{
                width: "100%",
                padding: "18px 26px",
                marginTop: "25px",
                background: `linear-gradient(135deg, ${theme.gold}, ${theme.cognac200})`,
                color: theme.espresso,
                border: "none",
                borderRadius: "16px",
                fontSize: "16px",
                fontWeight: "700",
                cursor: loading ? "not-allowed" : "pointer",
                boxShadow: `0 15px 40px rgba(212, 175, 144, 0.5)`,
                transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)"
              }}
              onMouseOver={(e) => {
                if (!loading) {
                  e.target.style.transform = "translateY(-3px)";
                  e.target.style.boxShadow = `0 25px 50px rgba(212, 175, 144, 0.6)`;
                }
              }}
              onMouseOut={(e) => {
                e.target.style.transform = "translateY(0)";
                e.target.style.boxShadow = `0 15px 40px rgba(212, 175, 144, 0.5)`;
              }}
            >
              {loading ? "💾 Saving..." : "✅ Save Profile"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;
