import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import axios from "axios";

const AdminLogin = () => {
  const navigate = useNavigate();
  const [credentials, setCredentials] = useState({ email: "", password: "" });

  const handleChange = (e) => {
    setCredentials({ ...credentials, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("http://localhost:5000/api/admin/login", credentials);
      localStorage.setItem("adminToken", res.data.token); // Store token
      alert(res.data.message);
      navigate("/admin-dashboard");
    } catch (err) {
      alert(err.response?.data?.message || "Admin login failed");
      console.log(err);
    }
  };

  // Sand & Cognac Theme Colors (matching dashboard)
  const theme = {
    ivory: "#F8F1E9",      // Lightest backgrounds
    sand: "#D2B48C",       // Accents
    cognac: "#C68E4A",     // Primary buttons
    chestnut: "#8B4513",   // Secondary
    coffee: "#6F4E37",     // Text, borders
    espresso: "#3D2B1F",   // Dark text
  };

  return (
    <div style={{ 
      background: `linear-gradient(135deg, ${theme.ivory} 0%, ${theme.sand} 50%, ${theme.cognac} 100%)`,
      minHeight: "100vh",
      fontFamily: "system-ui, -apple-system, sans-serif",
    }}>
      <Navbar />
      <div style={{ 
        display: "flex", 
        justifyContent: "center", 
        alignItems: "center", 
        minHeight: "90vh",
        padding: "20px",
      }}>
        <form
          onSubmit={handleSubmit}
          style={{
            maxWidth: "420px",
            width: "100%",
            padding: "48px 40px",
            borderRadius: "20px",
            background: theme.ivory,
            boxShadow: "0 20px 40px rgba(61,43,31,0.15)",
            border: `1px solid ${theme.sand}`,
            backdropFilter: "blur(10px)",
          }}
        >
          {/* Logo/Title */}
          <div style={{
            textAlign: "center",
            marginBottom: "40px",
          }}>
            <div style={{
              fontSize: "48px",
              marginBottom: "8px",
            }}>
              📚
            </div>
            <h2 style={{ 
              margin: "0 0 8px 0",
              fontSize: "28px",
              fontWeight: "700",
              color: theme.espresso,
              background: `linear-gradient(135deg, ${theme.espresso}, ${theme.coffee})`,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}>
              Admin Login
            </h2>
            <p style={{
              color: theme.coffee,
              fontSize: "16px",
              margin: 0,
            }}>
              Welcome back to the Library Admin Panel
            </p>
          </div>

          {/* Email Input */}
          <div style={{ marginBottom: "24px" }}>
            <label style={{
              display: "block",
              marginBottom: "8px",
              fontWeight: "600",
              color: theme.espresso,
              fontSize: "14px",
            }}>
              📧 Email
            </label>
            <input
              type="email"
              name="email"
              value={credentials.email}
              onChange={handleChange}
              style={{
                width: "100%",
                padding: "16px 20px",
                borderRadius: "12px",
                border: `2px solid ${theme.sand}`,
                fontSize: "16px",
                background: "rgba(248,241,233,0.8)",
                color: theme.espresso,
                transition: "all 0.3s ease",
                fontFamily: "inherit",
              }}
              onFocus={(e) => {
                e.target.style.borderColor = theme.cognac;
                e.target.style.background = theme.ivory;
                e.target.style.boxShadow = "0 0 0 3px rgba(198,142,74,0.1)";
              }}
              onBlur={(e) => {
                e.target.style.borderColor = theme.sand;
                e.target.style.background = "rgba(248,241,233,0.8)";
                e.target.style.boxShadow = "none";
              }}
              required
              placeholder="admin@library.com"
            />
          </div>

          {/* Password Input */}
          <div style={{ marginBottom: "32px" }}>
            <label style={{
              display: "block",
              marginBottom: "8px",
              fontWeight: "600",
              color: theme.espresso,
              fontSize: "14px",
            }}>
              🔒 Password
            </label>
            <input
              type="password"
              name="password"
              value={credentials.password}
              onChange={handleChange}
              style={{
                width: "100%",
                padding: "16px 20px",
                borderRadius: "12px",
                border: `2px solid ${theme.sand}`,
                fontSize: "16px",
                background: "rgba(248,241,233,0.8)",
                color: theme.espresso,
                transition: "all 0.3s ease",
                fontFamily: "inherit",
              }}
              onFocus={(e) => {
                e.target.style.borderColor = theme.cognac;
                e.target.style.background = theme.ivory;
                e.target.style.boxShadow = "0 0 0 3px rgba(198,142,74,0.1)";
              }}
              onBlur={(e) => {
                e.target.style.borderColor = theme.sand;
                e.target.style.background = "rgba(248,241,233,0.8)";
                e.target.style.boxShadow = "none";
              }}
              required
              placeholder="Enter your password"
            />
          </div>

          {/* Login Button */}
          <button 
            type="submit" 
            style={{ 
              width: "100%", 
              padding: "18px",
              border: "none", 
              borderRadius: "12px", 
              background: `linear-gradient(135deg, ${theme.cognac} 0%, ${theme.chestnut} 100%)`,
              color: theme.ivory, 
              cursor: "pointer", 
              fontSize: "18px", 
              fontWeight: "700",
              boxShadow: "0 8px 24px rgba(198,142,74,0.4)",
              transition: "all 0.3s ease",
              position: "relative",
              overflow: "hidden",
              fontFamily: "inherit",
            }}
            onMouseOver={(e) => {
              e.target.style.transform = "translateY(-2px)";
              e.target.style.boxShadow = "0 12px 32px rgba(198,142,74,0.5)";
            }}
            onMouseOut={(e) => {
              e.target.style.transform = "translateY(0)";
              e.target.style.boxShadow = "0 8px 24px rgba(198,142,74,0.4)";
            }}
          >
            🚀 Sign In
          </button>

          {/* Divider */}
          <div style={{
            textAlign: "center",
            margin: "32px 0 0 0",
            paddingTop: "24px",
            borderTop: `1px solid ${theme.sand}`,
          }}>
            <p style={{
              color: theme.coffee,
              fontSize: "14px",
              margin: "0",
            }}>
              Secure Library Management System
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AdminLogin;
