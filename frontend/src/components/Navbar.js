import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export default function Navbar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem('token');
    toast.info('🔒 Logged out successfully');

    // Redirect after a short delay to allow toast to appear
    setTimeout(() => {
      navigate('/login');
    }, 2000);
  };

  return (
    <>
      <nav className="bg-gray-800 text-white px-6 py-3 flex justify-between items-center fixed top-0 left-0 right-0 z-50 shadow-md">
        {/* Left - Title */}
        <h1 className="text-xl font-bold">NotesKeeper</h1>

        {/* Center - Search Input */}
        <div className="flex-1 mx-6">
          <input
            type="text"
            placeholder="Search notes..."
            className="w-full max-w-md px-3 py-1.5 rounded bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        {/* Right - Logout Button */}
        <button
          onClick={logout}
          className="bg-red-500 hover:bg-red-600 transition px-4 py-2 rounded text-sm"
        >
          Logout
        </button>
      </nav>

      {/* Toast container */}
      <ToastContainer position="top-right" autoClose={2000} />
    </>
  );
}
