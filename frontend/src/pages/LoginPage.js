import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const loginUser = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post('/api/login', { email, password });
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('username', res.data.username);

      toast.success("🎉 Login successful!", {
        position: "top-right",
        autoClose: 3000,
      });

      // Delay navigation to allow toast to show
      setTimeout(() => {
        navigate('/dashboard');
      }, 3000);

    } catch (err) {
      toast.error(err.response?.data?.error || '❌ Invalid email or password', {
        position: "top-right",
        autoClose: 3000,
      });
    }
  };

  return (
    <div className="register-wrapper">
      <div className="container">
        <h2 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '1rem' }}>Login</h2>
        <form onSubmit={loginUser}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
            style={{ width: '100%', padding: '0.6rem', marginBottom: '1rem', borderRadius: '6px', border: '1px solid #ccc' }}
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
            style={{ width: '100%', padding: '0.6rem', marginBottom: '1rem', borderRadius: '6px', border: '1px solid #ccc' }}
          />
          <button
            type="submit"
            style={{
              width: '100%',
              padding: '0.7rem',
              backgroundColor: '#007bff',
              color: '#fff',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer'
            }}
          >
            Login
          </button>
        </form>

        <div style={{ marginTop: '1.5rem', textAlign: 'center' }}>
          <p>Don't have an account?</p>
          <button
            onClick={() => navigate('/')}
            style={{ marginTop: '0.5rem', color: '#007bff', textDecoration: 'underline', background: 'none', border: 'none', cursor: 'pointer' }}
          >
            Register
          </button>
        </div>
      </div>

      {/* Toast container for all toasts */}
      <ToastContainer />
    </div>
  );
}
