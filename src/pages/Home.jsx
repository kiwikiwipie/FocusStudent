import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-16 text-center">
      <h1 className="text-5xl font-extrabold text-purple-950 mb-6">Boost Your Study Productivity</h1>
      <p className="text-lg text-purple-900 mb-8 max-w-2xl mx-auto">
        Manage your academic schedule, track assignments, and focus deeply with customized Pomodoro sessions.
      </p>
      <div className="flex justify-center gap-4">
        <Link to="/register" className="bg-purple-900 hover:bg-purple-800 text-white px-8 py-3 rounded-xl font-bold shadow-lg">
          Get Started
        </Link>
        <Link to="/about" className="bg-white hover:bg-gray-100 text-purple-950 px-8 py-3 rounded-xl font-bold shadow-lg">
          Learn More
        </Link>
      </div>
    </div>
  );
}