import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-purple-950 text-white py-6 mt-auto">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center text-sm">
        <p>&copy; {new Date().getFullYear()} FocusStudent. All rights reserved.</p>
        <div className="flex space-x-4 mt-2 md:mt-0">
          <Link to="/about" className="hover:text-purple-300">About</Link>
          <Link to="/tips" className="hover:text-purple-300">Tips</Link>
          <Link to="/contact" className="hover:text-purple-300">Contact</Link>
        </div>
      </div>
    </footer>
  );
}