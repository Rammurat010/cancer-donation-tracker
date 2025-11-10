import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";

function Dashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({
    donor_name: "",
    email: "",
    amount: "",
    payment_method: "Credit Card",
  });

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      setLoading(true);
      const response = await axios.get("/api/stats");
      setStats(response.data);
    } catch (err) {
      setError("Failed to fetch dashboard data");
      console.error("Error:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("/api/donations", formData);
      setFormData({
        donor_name: "",
        email: "",
        amount: "",
        payment_method: "Credit Card",
      });
      fetchStats(); // Refresh data
      alert("Donation added successfully!");
    } catch (err) {
      alert("Failed to add donation");
      console.error("Error:", err);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  if (loading) return <div className="loading">Loading dashboard...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="container">
      <div className="header">
        <h1>Cancer Awareness & Support</h1>
        <p>Donation Tracking Dashboard</p>
      </div>

      {/* Add Donation Form */}
      <div className="add-donation-form">
        <h2 className="section-title">Add New Donation</h2>
        <form onSubmit={handleSubmit}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
              gap: "1rem",
            }}
          >
            <div className="form-group">
              <label>Donor Name</label>
              <input
                type="text"
                name="donor_name"
                value={formData.donor_name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label>Amount ($)</label>
              <input
                type="number"
                name="amount"
                value={formData.amount}
                onChange={handleChange}
                step="0.01"
                min="1"
                required
              />
            </div>
            <div className="form-group">
              <label>Payment Method</label>
              <select
                name="payment_method"
                value={formData.payment_method}
                onChange={handleChange}
                required
              >
                <option value="Credit Card">Credit Card</option>
                <option value="PayPal">PayPal</option>
                <option value="Bank Transfer">Bank Transfer</option>
              </select>
            </div>
          </div>
          <button type="submit" className="btn" style={{ marginTop: "1rem" }}>
            Add Donation
          </button>
        </form>
      </div>

      {/* Statistics Cards */}
      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Donations</h3>
          <div className="value">${stats.totalDonations?.toLocaleString()}</div>
        </div>
        <div className="stat-card">
          <h3>Number of Donors</h3>
          <div className="value">{stats.donorCount?.toLocaleString()}</div>
        </div>
        <div className="stat-card">
          <h3>Average Donation</h3>
          <div className="value">
            $
            {stats.donorCount
              ? (stats.totalDonations / stats.donorCount).toFixed(2)
              : "0.00"}
          </div>
        </div>
      </div>

      {/* Charts and Recent Donations */}
      <div className="dashboard-content">
        <div className="chart-section">
          <h2 className="section-title">Monthly Donation Trends</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={stats.monthlyTrends}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="monthly_total"
                stroke="#667eea"
                strokeWidth={2}
              />
            </LineChart>
          </ResponsiveContainer>

          <h3 style={{ marginTop: "2rem", marginBottom: "1rem" }}>
            Donations by Month
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={stats.monthlyTrends}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="donation_count" fill="#764ba2" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="recent-donations">
          <h2 className="section-title">Recent Donations</h2>
          <table className="donations-table">
            <thead>
              <tr>
                <th>Donor</th>
                <th>Amount</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {stats.recentDonations?.map((donation, index) => (
                <tr key={index}>
                  <td>{donation.donor_name}</td>
                  <td className="amount">${donation.amount}</td>
                  <td>
                    {new Date(donation.donation_date).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
