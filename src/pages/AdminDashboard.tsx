import React, { useEffect, useState } from 'react';

const AdminDashboard = () => {
  const [donations, setDonations] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/donations")
      .then(res => res.json())
      .then(data => setDonations(data))
      .catch(err => console.error(err));
  }, []);

  const deleteDonation = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this donation?")) return;
    await fetch("http://localhost:5000/api/donations/" + id, { method: "DELETE" });
    setDonations(donations.filter((d: any) => d._id !== id));
  };

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Admin Dashboard</h1>
      <table className="w-full border">
        <thead>
          <tr className="bg-gray-100">
            <th>Type</th>
            <th>Description</th>
            <th>Location</th>
            <th>Donor</th>
            <th>Contact</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {donations.map((d: any) => (
            <tr key={d._id} className="border-t">
              <td>{d.type}</td>
              <td>{d.description}</td>
              <td>{d.location}</td>
              <td>{d.donorName}</td>
              <td>{d.contact}</td>
              <td>
                <button onClick={() => deleteDonation(d._id)} className="text-red-600">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminDashboard;