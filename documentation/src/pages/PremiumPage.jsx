
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export const PremiumPage = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [isUnlocked, setIsUnlocked] = useState(false); 

  
  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem("user"));
    if (userData?.userName) {
      setUsername(userData.userName);

      
      const unlocked = localStorage.getItem(`premiumUnlocked_${userData.userName}`);
      if (unlocked === "true") {
        setIsUnlocked(true);
      }
    } else {
      alert("Please log in first!");
      navigate("/");
    }
  }, [navigate]);

  const handleUnlock = () => {
    if (!username) { 
      alert("User not found! Please log in again.");
      return;
    }

    
    if (isUnlocked) {
      alert("✅ Premium features are already unlocked!");
      navigate("/home");
    }

    
    localStorage.setItem(`premiumUnlocked_${username}`, "true");
    setIsUnlocked(true);

    alert("🎉 Premium features unlocked successfully!");
    navigate("/home");
  };

  return (
    <div style={{ padding: "2rem" }}>
      <h2 className="mb-4 text-center">💎 Premium Expense Tracker</h2>

      <div className="text-center mt-5">
        <button
          className="btn btn-warning fw-bold px-4 py-2"
          onClick={handleUnlock}
        >
          🔓 {isUnlocked ? "Premium Already Unlocked" : "Unlock Premium Features"}
        </button>
      </div>
    </div>
  );
};
