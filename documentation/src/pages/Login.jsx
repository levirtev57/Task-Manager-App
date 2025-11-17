import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export const Login = () => {
  const [logindata, setLoginData] = useState({
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setLoginData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("Submitted data:", logindata);

    try {
      const response = await axios.post("http://localhost:5000/api/user/login", logindata);

      if (response.data.success) {
        alert("Login successful!");

        
        setLoginData({ email: "", password: "" });

        
        const token = response.data.token;
        localStorage.setItem("token", token);

      
        const user = response.data.user;
        localStorage.setItem("user", JSON.stringify(user));

        console.log("User:", user);
        console.log("Token:", token);

        
        navigate("/home");
      } else {
        alert(response.data.message || "Login failed!");
      }
    } catch (error) {
      console.error("Login error:", error);
      alert(error.response?.data?.message || "Login failed. Please try again.");
    }
  };

  const handleRegisterClick = () => {
    navigate("/register");
  };

  return (
    <div className="container mt-5" style={{ maxWidth: "400px" }}>
      <div className="card shadow-lg ">
        <div className="card-body">
          <h3 className="card-title text-center fw-bold mb-4">Login</h3>

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label fw-bold">Email</label>
              <input 
                type="email"
                name="email"
                value={logindata.email}
                onChange={handleChange}
                placeholder="Enter your email"
                className="form-control"
                required

                
              />
            </div>

            <div className="mb-3">
              <label className="form-label fw-bold">Password</label>
              <input
                type="password"
                name="password"
                value={logindata.password}
                onChange={handleChange}
                placeholder="Enter your password"
                className="form-control"
                required
              />
            </div>

            <div className="d-grid gap-2">
              <button type="submit" className="btn btn-primary">
                Login
              </button>
              <button
                type="button"
                className="btn btn-success"
                onClick={handleRegisterClick}
              >
                Register
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
