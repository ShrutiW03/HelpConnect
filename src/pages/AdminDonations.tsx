import React, { useEffect, useState } from "react";

interface Donation {
  _id: string;
  type: string;
  description: string;
  location: string;
  donorName: string;
  contact: string;
}

const AdminDonations = () => {
  const [donations, setDonations] = useState<Donation[]>([]);

  const fetchDonations = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/donations");
      const data = await response.json();
      setDonations(data);
    } catch (error) {
      console.error("Failed to fetch donations:", error);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this donation?")) return;
    try {
      await fetch(`http://localhost:5000/api/donations/${id}`, {
        method: "DELETE",
      });
      setDonations(donations.filter((donation) => donation._id !== id));
    } catch (error) {
      console.error("Failed to delete donation:", error);
    }
  };

  useEffect(() => {
    fetchDonations();
  }, []);

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Admin - Manage Donations</h1>
      {donations.length === 0 ? (
        <p>No donations available.</p>
      ) : (
        <table className="w-full border border-gray-300">
          <thead>
            <tr className="bg-gray-100">
              <th className="p-2 border">Type</th>
              <th className="p-2 border">Description</th>
              <th className="p-2 border">Location</th>
              <th className="p-2 border">Donor</th>
              <th className="p-2 border">Contact</th>
              <th className="p-2 border">Actions</th>
            </tr>
          </thead>
          <tbody>
            {donations.map((donation) => (
              <tr key={donation._id}>
                <td className="p-2 border">{donation.type}</td>
                <td className="p-2 border">{donation.description}</td>
                <td className="p-2 border">{donation.location}</td>
                <td className="p-2 border">{donation.donorName}</td>
                <td className="p-2 border">{donation.contact}</td>
                <td className="p-2 border text-center">
                  <button
                    onClick={() => handleDelete(donation._id)}
                    className="text-red-600 hover:underline"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default AdminDonations;