'use client';

import { useState, useEffect } from 'react';
import axios from 'axios';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from 'recharts';

export default function DomainAnalytics() {
  const [domains, setDomains] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  // State for analysis data
  const [totalDomains, setTotalDomains] = useState(0);
  const [topIPs, setTopIPs] = useState([]);
  const [trancoDistribution, setTrancoDistribution] = useState([]);
  const [domainsOverTime, setDomainsOverTime] = useState([]);
  const [averageDomainAge, setAverageDomainAge] = useState(0);

  useEffect(() => {
    const fetchDomains = async () => {
      setLoading(true);
      setError(null);

      try {
        const res = await axios.get('https://recherche-2.onrender.com/domains');
        const fetchedDomains = res.data;
        setDomains(fetchedDomains);

        // Perform analyses
        analyzeDomains(fetchedDomains);
      } catch (err) {
        setError('Failed to fetch domains for analytics. Please try again.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchDomains();
  }, []);

  const analyzeDomains = (domains) => {
    // Total number of domains
    setTotalDomains(domains.length);

    // Top 5 IP addresses by frequency
    const ipFrequency = {};
    domains.forEach((domain) => {
      domain.ip_addresses.forEach((ip) => {
        ipFrequency[ip] = (ipFrequency[ip] || 0) + 1;
      });
    });
    const sortedIPs = Object.entries(ipFrequency)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([ip, count]) => ({ ip, count }));
    setTopIPs(sortedIPs);

    // Tranco rank distribution
    const trancoCounts = { 'In Top 1M': 0, 'Not in Top 1M': 0 };
    domains.forEach((domain) => {
      if (domain.tranco_rank === 'Not in top 1M') {
        trancoCounts['Not in Top 1M'] += 1;
      } else {
        trancoCounts['In Top 1M'] += 1;
      }
    });
    const trancoData = Object.entries(trancoCounts).map(([name, value]) => ({ name, value }));
    setTrancoDistribution(trancoData);

    // Domains over time (group by date)
    const domainsByDate = {};
    domains.forEach((domain) => {
      const date = new Date(domain.timestamp).toISOString().split('T')[0]; // YYYY-MM-DD
      domainsByDate[date] = (domainsByDate[date] || 0) + 1;
    });
    const domainsOverTimeData = Object.entries(domainsByDate)
      .map(([date, count]) => ({ date, count }))
      .sort((a, b) => new Date(a.date) - new Date(b.date));
    setDomainsOverTime(domainsOverTimeData);

    // Average domain age
    const now = new Date();
    const totalAgeInDays = domains.reduce((sum, domain) => {
      const timestamp = new Date(domain.timestamp);
      const ageInDays = (now - timestamp) / (1000 * 60 * 60 * 24); // Convert milliseconds to days
      return sum + ageInDays;
    }, 0);
    const avgAge = domains.length > 0 ? (totalAgeInDays / domains.length).toFixed(2) : 0;
    setAverageDomainAge(avgAge);
  };

  // Colors for the pie chart
  const COLORS = ['#3B82F6', '#EF4444'];

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6 text-gray-800">Domain Analytics</h1>

      {loading && <p className="text-gray-700 text-center">Loading analytics...</p>}

      {error && (
        <div className="bg-red-100 text-red-700 p-4 rounded-lg mb-4 text-center">
          {error}
        </div>
      )}

      {!loading && !error && domains.length === 0 && (
        <p className="text-gray-700 text-center">No domains available for analysis.</p>
      )}

      {!loading && !error && domains.length > 0 && (
        <div className="space-y-8">
          {/* Summary Statistics */}
          <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">Summary Statistics</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-gray-50 p-4 rounded-lg text-center">
                <p className="text-lg text-gray-700">Total Domains</p>
                <p className="text-2xl font-bold text-blue-600">{totalDomains}</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg text-center">
                <p className="text-lg text-gray-700">Average Domain Age (Days)</p>
                <p className="text-2xl font-bold text-blue-600">{averageDomainAge}</p>
              </div>
            </div>
          </div>

          {/* Top 5 IP Addresses (Bar Chart) */}
          <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">Top 5 IP Addresses by Frequency</h2>
            <div className="flex justify-center">
              <BarChart width={600} height={300} data={topIPs}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="ip" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip contentStyle={{ backgroundColor: '#f9fafb', border: '1px solid #e5e7eb' }} />
                <Legend />
                <Bar dataKey="count" fill="#3B82F6" />
              </BarChart>
            </div>
          </div>

          {/* Tranco Rank Distribution (Pie Chart) */}
          <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">Tranco Rank Distribution</h2>
            <div className="flex justify-center">
              <PieChart width={400} height={400}>
                <Pie
                  data={trancoDistribution}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={150}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {trancoDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#f9fafb', border: '1px solid #e5e7eb' }} />
              </PieChart>
            </div>
          </div>

          {/* Domains Over Time (Line Chart) */}
          <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">Domains Added Over Time</h2>
            <div className="flex justify-center">
              <LineChart width={600} height={300} data={domainsOverTime}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="date" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip contentStyle={{ backgroundColor: '#f9fafb', border: '1px solid #e5e7eb' }} />
                <Legend />
                <Line type="monotone" dataKey="count" stroke="#EF4444" />
              </LineChart>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}