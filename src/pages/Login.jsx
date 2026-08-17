import { useState } from 'react';
import { auth } from '../lib/firebase';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { Link, useNavigate } from 'react-router-dom';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate('/service');
    } catch (err) {
      setError('Invalid credentials. Please check your details.');
    }
  };

  return (
    <div className="max-w-md mx-auto mt-16 p-8 bg-white/90 backdrop-blur rounded-2xl shadow-xl">
      <h2 className="text-2xl font-bold text-center text-purple-950 mb-6">Login to FocusStudent</h2>
      {error && <p className="bg-red-100 text-red-600 p-2 rounded mb-4 text-sm">{error}</p>}
      <form onSubmit={handleLogin} className="space-y-4">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">Email</label>
          <input
            type="email"
            className="w-full p-3 border rounded-lg outline-none focus:ring-2 focus:ring-purple-600"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">Password</label>
          <input
            type="password"
            className="w-full p-3 border rounded-lg outline-none focus:ring-2 focus:ring-purple-600"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <button type="submit" className="w-full bg-purple-900 text-white font-bold py-3 rounded-lg hover:bg-purple-800">
          Sign In
        </button>
      </form>
      <div className="mt-4 text-center text-sm space-y-2">
        <p><Link to="/reset-password" className="text-purple-800 hover:underline">Forgot password?</Link></p>
        <p>Don't have an account? <Link to="/register" className="text-purple-800 font-bold hover:underline">Register</Link></p>
      </div>
    </div>
  );
}