import React from "react";
import { Link } from "react-router-dom";

// Sand & Cognac Theme Colors
const theme = {
  ivory: "#F8F1E9",
  sand: "#D2B48C", 
  cognac: "#C68E4A",
  chestnut: "#8B4513",
  coffee: "#6F4E37",
  espresso: "#3D2B1F",
};

const Navbar = () => {
  return (
    <nav
      style={{
        width: "98%",
        position: "fixed",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "10px 20px",
        background: `linear-gradient(90deg, ${theme.cognac}, ${theme.chestnut})`,
        color: theme.ivory,
        boxShadow: `0 4px 12px ${theme.cognac}40`,
        zIndex: 100,
        top: 0,
        left: 0,
        height: "5vh",
        backdropFilter: "blur(10px)"
      }}
    >
      <h2 style={{ 
        margin: 0, 
        fontWeight: "700",
        textShadow: `1px 1px 2px ${theme.espresso}40`
      }}>Book Burrow</h2>
      <div style={{ display: "flex", gap: "15px" }}>
        <Link 
          to="/home" 
          style={{ 
            color: theme.ivory, 
            textDecoration: "none",
            fontWeight: "500",
            padding: "8px 12px",
            borderRadius: "8px",
            transition: "all 0.3s ease",
            fontSize: "15px"
          }}
        >
          Home
        </Link>
        <Link 
          to="/profile" 
          style={{ 
            color: theme.ivory, 
            textDecoration: "none",
            fontWeight: "500",
            padding: "8px 12px",
            borderRadius: "8px",
            transition: "all 0.3s ease",
            fontSize: "15px"
          }}
        >
          Profile
        </Link>
        <Link 
          to="/signup" 
          style={{ 
            color: theme.ivory, 
            textDecoration: "none",
            fontWeight: "500",
            padding: "8px 12px",
            borderRadius: "8px",
            transition: "all 0.3s ease",
            fontSize: "15px"
          }}
        >
          Signup
        </Link>
        <Link 
          to="/" 
          style={{ 
            color: theme.ivory, 
            textDecoration: "none",
            fontWeight: "500",
            padding: "8px 12px",
            borderRadius: "8px",
            transition: "all 0.3s ease",
            fontSize: "15px"
          }}
        >
          Logout
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
