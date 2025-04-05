'use client'; // This makes the component a Client Component

import { useState } from 'react';
import axios from 'axios';

export default function ExtractDomains() {
  const [url, setUrl] = useState('');
  const [response, setResponse] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResponse(null);

    try {
      const res = await axios.post('https://recherche-2.onrender.com/extract-and-process', { url });
      setResponse(res.data);
    } catch (err) {
      setError('Failed to process the URL. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 text-black p-6">
      <h1 className="text-3xl text-white font-bold mb-4">Extract Domains</h1>
      <form onSubmit={handleSubmit} className="mb-6">
        <div className="mb-4">
          <label htmlFor="url" className="block text-gray-700 font-medium mb-2">
            Enter URL
          </label>
          <input
            type="text"
            id="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://example.com"
            className="w-full text-white p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:bg-blue-400"
          disabled={loading}
        >
          {loading ? 'Processing...' : 'Extract Domains'}
        </button>
      </form>

      {error && (
        <div className="bg-red-100 text-red-700 p-4 rounded mb-4">
          {error}
        </div>
      )}

      {response && (
        <div className="bg-green-100 text-green-700 p-4 rounded">
          <h2 className="text-xl font-semibold mb-2">Processed Domains</h2>
          <ul className="list-disc list-inside">
            {response.map((item, index) => (
              <li key={index}>
                <strong>{item.domain}</strong> - IPs: {item.ip_addresses.join(', ')} - Tranco Rank: {item.tranco_rank}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}