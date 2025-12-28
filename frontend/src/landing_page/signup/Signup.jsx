// src/landing_page/signup/Signup.jsx
import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom"; 
import { toast } from "react-toastify";

function Signup() {
  const [isLogin, setIsLogin] = useState(true); // Toggle between Login and Signup
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });
  
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const endpoint = isLogin ? "http://localhost:3000/login" : "http://localhost:3000/signup";

    try {
      const response = await axios.post(endpoint, formData, {
        withCredentials: true, // Important for cookies
      });
      
      console.log(response.data);
      toast.success(response.data.message);
      //A small delay
      setTimeout(() => {
        window.location.href = "/dashboard"; 
      }, 1000);
      
      // Redirect to Dashboard on success
      // Note: Ensure your App.jsx has a route for "/dashboard"
      // window.location.href = "/dashboard"; 
      
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || error.response?.data?.error || "An error occurred");
    }
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6 col-lg-4">
          <div className="card shadow-sm">
            <div className="card-body p-5">
              <h2 className="text-center mb-4">{isLogin ? "Login" : "Sign Up"}</h2>
              
              <form onSubmit={handleSubmit}>
                {!isLogin && (
                  <div className="mb-3">
                    <label className="form-label">Email</label>
                    <input
                      type="email"
                      name="email"
                      className="form-control"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                )}
                
                <div className="mb-3">
                  <label className="form-label">Username</label>
                  <input
                    type="text"
                    name="username"
                    className="form-control"
                    value={formData.username}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Password</label>
                  <input
                    type="password"
                    name="password"
                    className="form-control"
                    value={formData.password}
                    onChange={handleChange}
                    required
                  />
                </div>

                <button type="submit" className="btn btn-primary w-100">
                  {isLogin ? "Login" : "Sign Up"}
                </button>
              </form>

              <div className="mt-3 text-center">
                <p className="text-muted">
                  {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
                  <span
                    style={{ cursor: "pointer", color: "blue", textDecoration: "underline" }}
                    onClick={() => setIsLogin(!isLogin)}
                  >
                    {isLogin ? "Sign Up" : "Login"}
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Signup;