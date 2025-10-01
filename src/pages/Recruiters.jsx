import React from 'react';
import Navbar from '../components/Navbar';

const Recruiters = () => {
  return (
    <div className="bg-gray-900 text-white min-h-screen">
      <Navbar />
      <section className="p-10">
        <h1 className="text-4xl font-bold mb-6 text-center">Recruiter Portal</h1>
        <p className="text-lg text-center mb-10">
          Browse Web3-enabled CVs and verify candidate credentials on-chain.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { name: "John Doe", role: "Blockchain Developer" },
            { name: "Jane Smith", role: "Smart Contract Engineer" },
            { name: "Michael Lee", role: "Fullstack Web3 Developer" },
          ].map((r, i) => (
            <div key={i} className="bg-gray-800 p-6 rounded-lg shadow-lg">
              <h2 className="text-xl font-semibold">{r.name}</h2>
              <p className="text-gray-400 text-sm">{r.role}</p>
              <button className="mt-4 bg-blue-500 px-4 py-2 rounded-lg hover:bg-blue-600">
                View Profile
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Recruiters;
