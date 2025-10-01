import React, { useState } from 'react';
import Navbar from '../components/Navbar';

const Dashboard = () => {
  const [file, setFile] = useState(null);

  const handleChange = (e) => {
    const selected = e.target.files[0];
    if (selected) setFile(selected);
  };

  const handleMint = () => {
    alert("🚀 SBT Minting will happen here (on Sui)");
  };

  return (
    <div className="bg-gray-900 text-white min-h-screen flex flex-col items-center py-10">
      <Navbar />
      <h1 className="text-3xl font-bold mb-6">User Dashboard</h1>

      <div className="bg-gray-800 p-6 rounded-lg w-96 text-center">
        <label className="block mb-4">
          <span className="text-lg font-semibold">Upload your CV</span>
          <input
            type="file"
            accept=".pdf,.doc,.docx"
            onChange={handleChange}
            className="mt-3 block w-full text-sm text-gray-300 
              file:mr-4 file:py-2 file:px-4 file:rounded-lg 
              file:border-0 file:text-sm file:font-semibold 
              file:bg-blue-500 file:text-white hover:file:bg-blue-600"
          />
        </label>

        {file && (
          <div className="mt-4 p-4 bg-gray-700 rounded-lg">
            <p className="font-semibold">Preview:</p>
            <p className="text-sm mt-2">{file.name}</p>
          </div>
        )}

        <button
          onClick={handleMint}
          disabled={!file}
          className="mt-6 bg-green-500 px-6 py-3 rounded-lg font-semibold hover:bg-green-600 disabled:opacity-50"
        >
          Mint Free SBT
        </button>
      </div>
    </div>
  );
};

export default Dashboard;
