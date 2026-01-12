import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import "./style.css";
import logo from "../assets/book.jpg";

// Sand & Cognac Theme Colors
const theme = {
  ivory: "#F8F1E9",
  sand: "#D2B48C", 
  cognac: "#C68E4A",
  chestnut: "#8B4513",
  coffee: "#6F4E37",
  espresso: "#3D2B1F",
};

const Login = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("http://localhost:5000/api/login", {
        email,
        password,
      });

      let user = res.data.user;

      // ✅ FORCE isAdmin true if admin login
      if (email === "admin@bookburrow.com" && password === "admin123") {
        user = { ...user, isAdmin: true, name: "Admin" };
      }

      localStorage.setItem("user", JSON.stringify(user));

      // 🔹 Redirect based on role
      if (user.isAdmin) {
        navigate("/admin-dashboard");
      } else {
        navigate("/Home");
      }
    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div 
      style={{
        background: `linear-gradient(135deg, ${theme.ivory} 0%, ${theme.sand} 50%, ${theme.cognac} 100%)`,
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "20px",
        fontFamily: "system-ui, -apple-system, sans-serif"
      }}
      className="container"
    >
      <form 
        onSubmit={handleSubmit} 
        style={{
          background: theme.ivory,
          padding: "40px",
          borderRadius: "24px",
          boxShadow: `0 20px 60px ${theme.cognac}30`,
          border: `1px solid ${theme.sand}`,
          width: "100%",
          maxWidth: "400px",
          textAlign: "center"
        }}
        className="form"
      >
        <img 
          src={logo} 
          alt="book" 
          style={{
            width: "120px",
            height: "120px",
            objectFit: "cover",
            borderRadius: "20px",
            boxShadow: `0 8px 24px ${theme.espresso}20`,
            border: `3px solid ${theme.cognac}`,
            marginBottom: "24px"
          }}
          className="book" 
        />

        <h2 style={{ 
          color: theme.espresso, 
          fontSize: "28px", 
          fontWeight: "700",
          marginBottom: "8px",
          textShadow: `1px 1px 2px ${theme.coffee}20`
        }}>
          WELCOME TO BOOK BURROW
        </h2>
        <h2 style={{ 
          color: theme.cognac, 
          fontSize: "18px", 
          fontWeight: "400",
          marginBottom: "32px",
          opacity: 0.9
        }}>
          Stories Live Here!!
        </h2>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{
            width: "90%",
            padding: "16px 20px",
            marginBottom: "20px",
            borderRadius: "16px",
            border: `2px solid ${theme.sand}`,
            outline: "none",
            fontSize: "16px",
            background: "rgba(248, 241, 233, 0.8)",
            color: theme.espresso,
            transition: "all 0.3s ease",
            boxShadow: `0 4px 12px ${theme.sand}10`
          }}
          className="input"
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{
            width: "90%",
            padding: "16px 20px",
            marginBottom: "28px",
            borderRadius: "16px",
            border: `2px solid ${theme.sand}`,
            outline: "none",
            fontSize: "16px",
            background: "rgba(248, 241, 233, 0.8)",
            color: theme.espresso,
            transition: "all 0.3s ease",
            boxShadow: `0 4px 12px ${theme.sand}10`
          }}
          className="input"
          required
        />

        <button 
          type="submit" 
          style={{
            width: "100%",
            padding: "16px 24px",
            background: `linear-gradient(135deg, ${theme.cognac}, ${theme.chestnut})`,
            border: "none",
            borderRadius: "16px",
            color: theme.ivory,
            fontSize: "18px",
            fontWeight: "600",
            cursor: "pointer",
            boxShadow: `0 8px 24px ${theme.cognac}40`,
            transition: "all 0.3s ease",
            marginBottom: "24px"
          }}
          className="button"
        >
          Login
        </button>

        <p style={{ 
          color: theme.coffee, 
          fontSize: "15px",
          margin: 0
        }} className="signup-text">
          Don't have an account?{" "}
          <Link 
            to="/signup" 
            style={{
              color: theme.cognac,
              fontWeight: "600",
              textDecoration: "none"
            }}
            className="signup-link"
          >
            Sign up
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Login;
