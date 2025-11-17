import React from "react";
import { Navigate } from "react-router-dom";

export const ProtectedRoute = ({ children }) => {
  const user = localStorage.getItem("user");

  if (!user) {
    alert("⚠️ Please login first!");
    return <Navigate to="/" replace />;
  }

  return children;
};
