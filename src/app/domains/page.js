'use client';

import { useState, useEffect } from 'react';
import axios from 'axios';

export default function DomainsList() {
  const [domains, setDomains] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchDomains = async () => {
      setLoading(true);
      setError(null);

      try {
        const res = await axios.get('https://recherche-2.onrender.com/domains');
        setDomains(res.data);
      } catch (err) {
        setError('Failed to fetch domains. Please try again.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchDomains();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 text-black p-6">
      <h1 className="text-3xl text-white font-bold mb-4">Domains List</h1>

      {loading && <p className="text-white">Loading domains...</p>}

      {error && (
        <div className="bg-red-100 text-red-700 p-4 rounded mb-4">
          {error}
        </div>
      )}

      {domains.length === 0 && !loading && !error && (
        <p className="text-gray-700">No domains found.</p>
      )}

      {domains.length > 0 && (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white border border-gray-300">
            <thead>
              <tr className="bg-gray-100">
                <th className="py-2 px-4 border-b text-left">Domain</th>
                <th className="py-2 px-4 border-b text-left">IP Addresses</th>
                <th className="py-2 px-4 border-b text-left">Tranco Rank</th>
                <th className="py-2 px-4 border-b text-left">Timestamp</th>
              </tr>
            </thead>
            <tbody>
              {domains.map((domain, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="py-2 px-4 border-b">{domain.domain}</td>
                  <td className="py-2 px-4 border-b">{domain.ip_addresses.join(', ')}</td>
                  <td className="py-2 px-4 border-b">{domain.tranco_rank}</td>
                  <td className="py-2 px-4 border-b">{domain.timestamp}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}