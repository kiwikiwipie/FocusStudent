import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { auth } from '../lib/firebase';
import { signOut } from 'firebase/auth';

export default function Navbar({ user }) {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = async () => {
    await signOut(auth);
    navigate('/login');
  };

  return (
    <nav className="bg-purple-900 text-white px-6 py-4 shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold tracking-wide">FocusStudent</Link>

        <div className="hidden md:flex items-center space-x-6 font-semibold">
          <Link to="/" className="hover:text-purple-300 transition">Home</Link>
          <Link to="/about" className="hover:text-purple-300 transition">About</Link>
          <Link to="/tips" className="hover:text-purple-300 transition">Tips</Link>
          <Link to="/contact" className="hover:text-purple-300 transition">Contact</Link>
          {user ? (
            <>
              <Link to="/service" className="hover:text-purple-300 transition">Service</Link>
              <button onClick={handleLogout} className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg transition">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="hover:text-purple-300 transition">Login</Link>
              <Link to="/register" className="bg-purple-600 hover:bg-purple-700 px-4 py-2 rounded-lg transition">Register</Link>
            </>
          )}
        </div>

        <button 
          onClick={() => setIsOpen(!isOpen)} 
          className="md:hidden focus:outline-none"
        >
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {isOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {isOpen && (
        <div className="md:hidden mt-4 flex flex-col space-y-3 pb-2 text-center font-medium">
          <Link to="/" onClick={() => setIsOpen(false)}>Home</Link>
          <Link to="/about" onClick={() => setIsOpen(false)}>About</Link>
          <Link to="/tips" onClick={() => setIsOpen(false)}>Tips</Link>
          <Link to="/contact" onClick={() => setIsOpen(false)}>Contact</Link>
          {user ? (
            <>
              <Link to="/service" onClick={() => setIsOpen(false)}>Service</Link>
              <button onClick={() => { handleLogout(); setIsOpen(false); }} className="bg-red-500 px-4 py-2 rounded-lg mx-auto w-3/4">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" onClick={() => setIsOpen(false)}>Login</Link>
              <Link to="/register" onClick={() => setIsOpen(false)}>Register</Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
}