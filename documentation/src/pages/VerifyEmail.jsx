import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";

export const VerifyEmail = () => {
  const [code, setCode] = useState("");
  const location = useLocation();
  const navigate = useNavigate();
  const email = location.state?.email;

  const handleVerify = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/user/verify", { email, code });
      alert(res.data.message);
      setTimeout(() => {
        navigate("/");
      }, 3000); // wait 2 seconds before redirecting
    } catch (error) {
      alert(error.response?.data?.message || "Verification failed");
    }
  };

  return (
    <div className="container mt-5" style={{ maxWidth: "400px" }}>
      <div className="card shadow-sm">
        <div className="card-body">
          <h3 className="text-center mb-4">Verify Email</h3>
          <form onSubmit={handleVerify}>
            <p className="text-center text-muted">A code has been sent to: <b>{email}</b></p>
            <input
              type="text"
              placeholder="Enter verification code"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              className="form-control mb-3"
              required
            />
            <button type="submit" className="btn btn-primary w-100">
              Verify
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
