import React, { useState, useEffect } from "react";
import axios from "axios";

function DonationsList() {
  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchDonations();
  }, []);

  const fetchDonations = async () => {
    try {
      const response = await axios.get("/api/donations");
      setDonations(response.data);
    } catch (err) {
      setError("Failed to fetch donations");
      console.error("Error:", err);
    } finally {
      setLoading(false);
    }
  };

  if (loading)
    return <div className="container loading">Loading donations...</div>;
  if (error) return <div className="container error">{error}</div>;

  return (
    <div className="container">
      <div className="header">
        <h1>All Donations</h1>
        <p>Complete list of all donations received</p>
      </div>

      <div
        style={{
          background: "white",
          padding: "1.5rem",
          borderRadius: "10px",
          boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
        }}
      >
        <h2 className="section-title">Donation History</h2>
        <table className="donations-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Donor Name</th>
              <th>Email</th>
              <th>Amount</th>
              <th>Payment Method</th>
              <th>Date</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {donations.map((donation) => (
              <tr key={donation.id}>
                <td>{donation.id}</td>
                <td>{donation.donor_name}</td>
                <td>{donation.email}</td>
                <td className="amount">${donation.amount}</td>
                <td>{donation.payment_method}</td>
                <td>{new Date(donation.donation_date).toLocaleDateString()}</td>
                <td>
                  <span
                    style={{
                      padding: "0.25rem 0.5rem",
                      borderRadius: "15px",
                      fontSize: "0.8rem",
                      backgroundColor:
                        donation.status === "completed" ? "#d4edda" : "#f8d7da",
                      color:
                        donation.status === "completed" ? "#155724" : "#721c24",
                    }}
                  >
                    {donation.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {donations.length === 0 && (
          <div style={{ textAlign: "center", padding: "2rem", color: "#666" }}>
            No donations found.
          </div>
        )}
      </div>
    </div>
  );
}

export default DonationsList;
