import React, { useEffect, useState } from "react";
import { Outlet, Link, useNavigate, useLocation } from "react-router-dom";

export const Layout = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [username, setUsername] = useState("");
  const [darkMode, setDarkMode] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false); 

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  const hideLogout = location.pathname === "/" || location.pathname === "/register";

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    const savedTheme = localStorage.getItem("theme");

    
    if (savedTheme === "dark") {
      setDarkMode(true);
      document.body.style.backgroundColor = "#121212";
      document.body.style.color = "#ffffff";
    } else {
      setDarkMode(false);
      document.body.style.backgroundColor = "#ffffff";
      document.body.style.color = "#000000";
    }

    
    if (!storedUser && location.pathname === "/home") {
      alert("⚠️ Please login first!");
      navigate("/");
    }

    if (storedUser) {
      try {
        const userData = JSON.parse(storedUser);
        setUsername(userData.userName || "User");
      } catch {
        setUsername("User");
      }
    }
  }, [location.pathname, navigate]);

 
  const toggleTheme = () => {
    const newTheme = !darkMode;
    setDarkMode(newTheme);
    localStorage.setItem("theme", newTheme ? "dark" : "light");
    document.body.style.backgroundColor = newTheme ? "#121212" : "#ffffff";
    document.body.style.color = newTheme ? "#ffffff" : "#000000";
  };

  
  const toggleMenu = () => setMenuOpen(!menuOpen);

  
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        minHeight: "100vh",
        fontFamily: "Arial, sans-serif",
        transition: "all 0.3s ease",
      }}
    >
      
      <header
        style={{
          backgroundColor: darkMode ? "#222" : "#1e14d9ff",
          padding: "1rem",
          color: "white",
          display: "flex",
          flexDirection: "column",
          transition: "all 0.3s ease",
        }}
      >
       
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          
          <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
            <h2 style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 600, margin: 0 }}>
              🍽️ Food Registration App
            </h2>

            {!hideLogout && (
              <span
                style={{
                  fontSize: "1rem",
                  background: "rgba(255,255,255,0.2)",
                  padding: "0.4rem 0.8rem",
                  borderRadius: "8px",
                  fontWeight: "bold",
                
                  color: darkMode ? "#fff" : "#f6f7efff",
                }}
              >
                👋 Welcome, <b>{username}</b>
              </span>
            )}
          </div>

          
          <div style={{ display: "flex", alignItems: "center", gap: "0.8rem" }}>
            
            <button
              onClick={toggleMenu}
              className="btn btn-outline-light d-md-none"
              style={{
                fontSize: "1.5rem",
                border: "none",
                background: "transparent",
              }}
            >
              ☰
            </button>

           
            <button
              onClick={toggleTheme}
              style={{
                background: darkMode ? "#FFC107" : "#333",
                color: darkMode ? "#000" : "#fff",
                border: "none",
                padding: "0.5rem 1rem",
                borderRadius: "5px",
                cursor: "pointer",
                fontWeight: "bold",
                transition: "0.3s",
              }}
            >
              {darkMode ? "🌞 Light Theme" : "🌙 Dark Theme "}
            </button>

            
           
           
            {!hideLogout && (
              <button
                onClick={handleLogout}
                style={{
                  background: darkMode ? "#E53935" : "blue",
                  border: "1px solid ",
                  color: "white",
                  padding: "0.5rem 1rem",
                  borderRadius: "5px",
                  cursor: "pointer",
                  fontWeight: "bold",
                }}
              >
                Logout
              </button>
            )}
          </div>
        </div>

        
        <nav
          className={`mt-3 ${menuOpen ? "d-block" : "d-none"} d-md-block`}
          style={{
            borderTop: "1px solid rgba(255,255,255,0.2)",
            paddingTop: "0.5rem",
            transition: "max-height 0.3s ease",
          }}
        >
          <ul
            className="nav flex-column flex-md-row"
            style={{ gap: "1rem", listStyle: "none", padding: 0, margin: 0 }}
          >
            <li>
              <Link
                className="nav-link text-white fw-bold"
                to="/home"
                onClick={() => setMenuOpen(false)}
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                className="nav-link text-white fw-bold"
                to="/register"
                onClick={() => setMenuOpen(false)}
              >
                Register
              </Link>
            </li>
            <li>
  <Link
    className="nav-link text-white fw-bold"
    to="/premium"
    onClick={() => setMenuOpen(false)}
  >
    Premium
  </Link>
</li>

          </ul>
        </nav>
      </header>

      
      <main style={{ flexGrow: 1, padding: "2rem", transition: "all 0.3s ease" }}>
        <Outlet />
      </main>

      
      <footer
        style={{
          backgroundColor: darkMode ? "#000" : "#1a0b02ff",
          padding: "1rem",
          color: "white",
          textAlign: "center",
          transition: "all 0.3s ease",
        }}
      >
        <p>© 2025 Food Registration App. All rights reserved.</p>
      </footer>
    </div>
  );
};
