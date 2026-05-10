import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-gradient-to-r from-violet-600 to-indigo-600 px-8 py-4 flex justify-between items-center sticky top-0 z-50 shadow-md">
      <h1 className="font-bold text-xl tracking-tight text-white">✍️ My Blog</h1>

      <div className="flex gap-8">
        <Link to="/" className="text-violet-100 hover:text-white text-sm font-medium transition-colors">Home</Link>
        <Link to="/about" className="text-violet-100 hover:text-white text-sm font-medium transition-colors">About</Link>
      </div>
    </nav>
  );
} 