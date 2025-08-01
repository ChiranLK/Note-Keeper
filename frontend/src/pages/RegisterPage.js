import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function RegisterPage() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    setError(""); // Reset error
    try {
      const res = await axios.post('/api/register', {
        username,
        email,
        password
      });

      if (res.status === 201) {
        toast.success("Registration successful! Please log in.", {
          position: "top-right",
          autoClose: 3000,
        });
        setTimeout(() => navigate('/login'), 3000); // Navigate after toast
      }
    } catch (err) {
      const backendError = err.response?.data?.error || err.message || 'Registration failed';
      toast.error(backendError, {
        position: "top-right",
        autoClose: 3000,
      });
      setError(backendError);
    }
  };

  return (
    <div className="register-wrapper">
      <ToastContainer /> {/* Toast container added */}
      <div className="container">
        <div className="top-bar">
          <h1>Notes-Keeper</h1>
        </div>
        <h1>Register</h1>
        <form onSubmit={handleRegister}>
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          {error && <p style={{ color: 'red' }}>{error}</p>}
          <button type="submit">Register</button>
        </form>

        <div className="mt-4 text-center">
          <p>Already have an account?</p>
          <button
            onClick={() => navigate('/login')}
            className="mt-2 text-blue-600 underline hover:text-blue-800"
          >
            Log in
          </button>
        </div>
      </div>
    </div>
  );
}

export default RegisterPage;
