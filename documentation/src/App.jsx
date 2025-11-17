import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Layout } from "./Layout";
import { Login } from "./pages/Login";
import { Register } from "./pages/Register";
import { PremiumPage } from "./pages/PremiumPage";
import { ProtectedRoute } from "./components/ProtectedRoute"; 
import { Homepage } from "./pages/Homepage";
import { VerifyEmail } from "./pages/VerifyEmail";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
         
          <Route index element={<Login />} />
          <Route path="register" element={<Register />} />
          <Route path="/home" element={<Homepage/>}/>
          <Route path="/verify" element={<VerifyEmail/>}/>

          
          <Route
            path="premium"
            element={
              <ProtectedRoute>
                <PremiumPage />
              </ProtectedRoute>
            }
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
