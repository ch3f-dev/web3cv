
import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="w-full bg-gray-800 py-4 px-6 flex justify-between items-center shadow-lg">
      <Link to="/" className="text-2xl font-bold text-blue-400">Web3 CV</Link>
      <div className="space-x-6">
        <Link to="/" className="hover:text-blue-400">Home</Link>
        <Link to="/dashboard" className="hover:text-blue-400">Dashboard</Link>
        <Link to="/recruiters" className="hover:text-blue-400">Recruiters</Link>
      </div>
      <button className="bg-blue-500 px-4 py-2 rounded-lg font-semibold hover:bg-blue-600">
        Connect Wallet
      </button>
    </nav>
  );
};

export default Navbar;
