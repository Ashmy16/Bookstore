import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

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

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [activeCategory, setActiveCategory] = useState(null);

  const categories = [
    "Fantasy",
    "Horror",
    "Poetry",
    "Mystery",
    "Romance",
    "Biography",
    "Comic"
  ];

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const category = params.get("category");
    setActiveCategory(category);
  }, [location.search]);

  const handleCategoryClick = (category) => {
    navigate(`/Home?category=${encodeURIComponent(category)}`);
  };

  return (
    <div
      style={{
        height: "100vh",
        width: "200px",
        background: `linear-gradient(180deg, ${theme.sand} 0%, ${theme.ivory} 100%)`,
        padding: "20px",
        position: "sticky",
        top: 0,
        boxShadow: `0 8px 24px ${theme.cognac}20`,
        zIndex: 1,
        borderTopRightRadius: "20px",
        borderBottomRightRadius: "20px",
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        marginTop: "-11vh",
        borderRight: `3px solid ${theme.cognac}`
      }}
    >
      <h2 style={{ 
        fontFamily: "Georgia, serif", 
        color: theme.espresso, 
        marginBottom: "20px",
        textShadow: `1px 1px 2px ${theme.coffee}20`
      }}>
        📚 Categories
      </h2>
      <ul style={{ listStyle: "none", padding: 0, width: "100%" }}>
        {categories.map((category) => (
          <li key={category} style={{ marginBottom: "12px" }}>
            <button
              style={{
                width: "100%",
                padding: "10px 15px",
                background: activeCategory === category ? theme.cognac : theme.ivory,
                border: "none",
                borderRadius: "30px",
                cursor: "pointer",
                textAlign: "left",
                fontSize: "16px",
                fontWeight: "500",
                color: activeCategory === category ? theme.ivory : theme.espresso,
                boxShadow: activeCategory === category 
                  ? `0 4px 12px ${theme.cognac}40` 
                  : `0 2px 8px ${theme.sand}20`,
                transition: "all 0.3s ease",
                transform: activeCategory === category ? "translateX(5px)" : "translateX(0)"
              }}
              onClick={() => handleCategoryClick(category)}
              onMouseOver={(e) => {
                if (activeCategory !== category) {
                  e.target.style.background = theme.cognac;
                  e.target.style.color = theme.ivory;
                  e.target.style.transform = "translateX(5px)";
                  e.target.style.boxShadow = `0 6px 20px ${theme.cognac}30`;
                }
              }}
              onMouseOut={(e) => {
                if (activeCategory !== category) {
                  e.target.style.background = theme.ivory;
                  e.target.style.color = theme.espresso;
                  e.target.style.transform = "translateX(0)";
                  e.target.style.boxShadow = `0 2px 8px ${theme.sand}20`;
                }
              }}
            >
              {category}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Sidebar;
