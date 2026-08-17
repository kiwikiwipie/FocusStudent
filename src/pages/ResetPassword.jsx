import { useState } from 'react';
import { auth } from '../lib/firebase';
import { sendPasswordResetEmail } from 'firebase/auth';
import { Link } from 'react-router-dom';

export default function ResetPassword() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleReset = async (e) => {
    e.preventDefault();
    try {
      await sendPasswordResetEmail(auth, email);
      setMessage('Password reset email sent! Check your inbox.');
      setError('');
    } catch (err) {
      setError('Failed to send reset email. Verify your email address.');
      setMessage('');
    }
  };

  return (
    <div className="max-w-md mx-auto mt-16 p-8 bg-white/90 backdrop-blur rounded-2xl shadow-xl">
      <h2 className="text-2xl font-bold text-center text-purple-950 mb-6">Reset Password</h2>
      {message && <p className="bg-green-100 text-green-700 p-2 rounded mb-4 text-sm">{message}</p>}
      {error && <p className="bg-red-100 text-red-600 p-2 rounded mb-4 text-sm">{error}</p>}
      <form onSubmit={handleReset} className="space-y-4">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">Email Address</label>
          <input
            type="email"
            className="w-full p-3 border rounded-lg outline-none focus:ring-2 focus:ring-purple-600"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <button type="submit" className="w-full bg-purple-900 text-white font-bold py-3 rounded-lg hover:bg-purple-800">
          Send Reset Link
        </button>
      </form>
      <p className="mt-4 text-center text-sm">
        Back to <Link to="/login" className="text-purple-800 font-bold hover:underline">Login</Link>
      </p>
    </div>
  );
}