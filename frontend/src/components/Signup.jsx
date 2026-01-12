import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

// Compact Sand & Cognac Theme Colors
const theme = {
  ivory: "#FAF7F2",
  sand: "#E8D5B7", 
  cognac: "#D4A574",
  chestnut: "#A67C5B",
  coffee: "#8B7355",
  espresso: "#5C4B3D",
  goldAccent: "#F4E4BC",
  shadowLight: "rgba(212, 165, 116, 0.15)",
  shadowMedium: "rgba(166, 124, 91, 0.25)",
  shadowDark: "rgba(92, 75, 61, 0.4)"
};

const Signup = () => {
  const navigate = useNavigate();
  const [accepted, setAccepted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    education: "",
    age: "",
    place: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSignup = async (e) => {
    e.preventDefault();

    if (!accepted) {
      alert("Please accept the Terms & Conditions");
      return;
    }

    try {
      const res = await axios.post(
        "http://localhost:5000/api/signup",
        formData
      );

      localStorage.setItem("user", JSON.stringify(res.data.user));
      navigate("/profile");
    } catch (err) {
      alert(err.response?.data?.message || "Signup failed");
    }
  };

  // Ultra-compact input styles
  const inputStyle = {
    width: "100%",
    padding: "12px 14px",
    marginBottom: "14px",
    borderRadius: "10px",
    border: `2px solid transparent`,
    fontSize: "14px",
    background: `linear-gradient(${theme.ivory}, ${theme.ivory}) padding-box, linear-gradient(135deg, ${theme.sand}, ${theme.cognac}) border-box`,
    color: theme.espresso,
    fontWeight: "500",
    boxShadow: `0 3px 16px ${theme.shadowLight}`,
    transition: "all 0.3s ease",
    outline: "none"
  };

  const inputFocusStyle = {
    ...inputStyle,
    background: `linear-gradient(${theme.ivory}, rgba(232, 213, 183, 0.1)) padding-box, linear-gradient(135deg, ${theme.cognac}, ${theme.chestnut}) border-box`,
    boxShadow: `0 8px 28px ${theme.shadowMedium}`,
    transform: "translateY(-1px)"
  };

  return (
    <div style={{ 
      background: `linear-gradient(135deg, ${theme.ivory} 0%, ${theme.sand} 30%, ${theme.cognac} 70%, ${theme.chestnut} 100%)`,
      height: "120vh",
      width: "130vw",
      position: "fixed",
      left: "50%",
      top: "50%",
      transform: "translate(-50%, -50%)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "15px",
      overflow: "hidden"
    }}>
      {/* Extended decorative elements to right */}
      <div style={{
        position: "absolute",
        top: "-30px",
        right: "-80px",
        width: "120px",
        height: "120px",
        background: `radial-gradient(circle, ${theme.goldAccent}25, transparent 60%)`,
        borderRadius: "50%",
        zIndex: 1
      }} />
      
      <div style={{
        position: "absolute",
        bottom: "-25px",
        right: "-60px",
        width: "100px",
        height: "100px",
        background: `radial-gradient(circle, ${theme.sand}20, transparent 60%)`,
        borderRadius: "50%",
        zIndex: 1
      }} />

      {/* MODERATELY WIDER FORM - 380px (was 320px) */}
      <form
        onSubmit={handleSignup}
        style={{
          maxWidth: "380px",        // Wider: 320px → 380px
          width: "100%",
          padding: "40px 90px",     // Slightly more padding for wider form
          borderRadius: "20px",     // Slightly larger radius
          margin: "0 auto",
          background: `linear-gradient(145deg, rgba(250, 247, 242, 0.97), rgba(232, 213, 183, 0.85))`,
          boxShadow: `0 20px 50px ${theme.shadowDark}, 0 10px 28px ${theme.shadowMedium}`,
          border: `1px solid rgba(232, 213, 183, 0.5)`,
          color: theme.espresso,
          position: "relative",
          zIndex: 2,
          backdropFilter: "blur(18px)"
        }}
      >
        {/* Ultra-compact Header */}
        <div style={{ 
          textAlign: "center", 
          marginBottom: "28px"
        }}>
          <h2 style={{ 
            fontSize: "26px",        // Slightly larger header
            fontWeight: "800",
            margin: "0 0 8px 0",
            background: `linear-gradient(135deg, ${theme.espresso}, ${theme.chestnut})`,
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            lineHeight: "1.2"
          }}>
            Sign Up
          </h2>
          <div style={{
            width: "60px",           // Wider underline
            height: "4px",
            background: `linear-gradient(90deg, ${theme.cognac}, ${theme.chestnut})`,
            margin: "0 auto",
            borderRadius: "2px"
          }} />
        </div>

        {/* Ultra-compact Form Fields */}
        <div style={{ marginBottom: "14px" }}>
          <label style={{ 
            color: theme.espresso, 
            fontWeight: "600", 
            display: "block", 
            marginBottom: "4px",
            fontSize: "13px"
          }}>Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            onFocus={(e) => Object.assign(e.target.style, inputFocusStyle)}
            onBlur={(e) => Object.assign(e.target.style, inputStyle)}
            style={inputStyle}
            required
            placeholder="Full name"
          />
        </div>

        <div style={{ marginBottom: "14px" }}>
          <label style={{ 
            color: theme.espresso, 
            fontWeight: "600", 
            display: "block", 
            marginBottom: "4px",
            fontSize: "13px"
          }}>Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            onFocus={(e) => Object.assign(e.target.style, inputFocusStyle)}
            onBlur={(e) => Object.assign(e.target.style, inputStyle)}
            style={inputStyle}
            required
            placeholder="email@example.com"
          />
        </div>

        <div style={{ marginBottom: "14px" }}>
          <label style={{ 
            color: theme.espresso, 
            fontWeight: "600", 
            display: "block", 
            marginBottom: "4px",
            fontSize: "13px"
          }}>Password</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            onFocus={(e) => Object.assign(e.target.style, inputFocusStyle)}
            onBlur={(e) => Object.assign(e.target.style, inputStyle)}
            style={inputStyle}
            required
            placeholder="Password"
          />
        </div>

        <div style={{ marginBottom: "14px" }}>
          <label style={{ 
            color: theme.espresso, 
            fontWeight: "600", 
            display: "block", 
            marginBottom: "4px",
            fontSize: "13px"
          }}>Phone</label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            onFocus={(e) => Object.assign(e.target.style, inputFocusStyle)}
            onBlur={(e) => Object.assign(e.target.style, inputStyle)}
            style={inputStyle}
            required
            placeholder="+91 9876543210"
          />
        </div>

        <div style={{ marginBottom: "14px" }}>
          <label style={{ 
            color: theme.espresso, 
            fontWeight: "600", 
            display: "block", 
            marginBottom: "4px",
            fontSize: "13px"
          }}>Education</label>
          <input
            type="text"
            name="education"
            value={formData.education}
            onChange={handleChange}
            onFocus={(e) => Object.assign(e.target.style, inputFocusStyle)}
            onBlur={(e) => Object.assign(e.target.style, inputStyle)}
            style={inputStyle}
            required
            placeholder="B.Tech CS"
          />
        </div>

        {/* Wider Grid - better proportions */}
        <div style={{ 
          display: "grid", 
          gridTemplateColumns: "1fr 1fr", 
          gap: "16px", 
          marginBottom: "20px" 
        }}>
          <div>
            <label style={{ 
              color: theme.espresso, 
              fontWeight: "600", 
              display: "block", 
              marginBottom: "4px",
              fontSize: "13px"
            }}>Age</label>
            <input
              type="number"
              name="age"
              value={formData.age}
              onChange={handleChange}
              onFocus={(e) => Object.assign(e.target.style, inputFocusStyle)}
              onBlur={(e) => Object.assign(e.target.style, inputStyle)}
              style={inputStyle}
              required
              placeholder="25"
              min="16"
              max="100"
            />
          </div>
          <div>
            <label style={{ 
              color: theme.espresso, 
              fontWeight: "600", 
              display: "block", 
              marginBottom: "4px",
              fontSize: "13px"
            }}>Place</label>
            <input
              type="text"
              name="place"
              value={formData.place}
              onChange={handleChange}
              onFocus={(e) => Object.assign(e.target.style, inputFocusStyle)}
              onBlur={(e) => Object.assign(e.target.style, inputStyle)}
              style={inputStyle}
              required
              placeholder="Kochi"
            />
          </div>
        </div>

        {/* Tight Terms */}
        <div
          style={{
            display: "flex",
            alignItems: "flex-start",
            gap: "10px",
            marginBottom: "20px",
            fontSize: "13px",
            color: theme.coffee,
            lineHeight: "1.4",
            padding: "14px",
            background: `rgba(250, 247, 242, 0.7)`,
            borderRadius: "10px",
            border: `1px solid ${theme.sand}`
          }}
        >
          <input
            type="checkbox"
            checked={accepted}
            onChange={(e) => setAccepted(e.target.checked)}
            style={{
              width: "16px",
              height: "16px",
              marginTop: "2px",
              accentColor: theme.cognac
            }}
          />
          <span style={{ fontWeight: "500" }}>
            Agree to Terms & Conditions also accept fines for late returns
          </span>
        </div>

        {/* Tight Button */}
        <button
          type="submit"
          disabled={!accepted}
          style={{
            width: "100%",
            padding: "14px 20px",
            border: "none",
            borderRadius: "12px",
            background: accepted 
              ? `linear-gradient(135deg, ${theme.cognac}, ${theme.chestnut})`
              : `linear-gradient(135deg, ${theme.sand}, ${theme.cognac})`,
            color: theme.ivory,
            cursor: accepted ? "pointer" : "not-allowed",
            fontSize: "15px",
            fontWeight: "700",
            letterSpacing: "0.3px",
            boxShadow: accepted 
              ? `0 10px 32px ${theme.shadowDark}` 
              : `0 6px 20px ${theme.shadowLight}`,
            transition: "all 0.3s ease"
          }}
          onMouseOver={(e) => {
            if (accepted) {
              e.target.style.transform = "translateY(-2px)";
              e.target.style.boxShadow = `0 16px 40px ${theme.shadowDark}`;
            }
          }}
          onMouseOut={(e) => {
            e.target.style.transform = "translateY(0)";
            e.target.style.boxShadow = accepted 
              ? `0 10px 32px ${theme.shadowDark}` 
              : `0 6px 20px ${theme.shadowLight}`;
          }}
        >
          {accepted ? "Create Account" : "Accept Terms"}
        </button>

        {/* Tight Link */}
        <p style={{ 
          marginTop: "16px", 
          textAlign: "center", 
          color: theme.coffee,
          fontSize: "13px"
        }}>
          Have account?{" "}
          <Link 
            to="/login" 
            style={{ 
              color: theme.cognac, 
              fontWeight: "700", 
              textDecoration: "none",
              background: `linear-gradient(135deg, ${theme.cognac}, ${theme.chestnut})`,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text"
            }}
          >
            Sign In
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Signup;
