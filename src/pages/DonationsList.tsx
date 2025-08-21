import React, { useEffect, useState } from 'react';

const DonationsList = () => {
  const [donations, setDonations] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/donations")
      .then(res => res.json())
      .then(data => setDonations(data));
  }, []);

  return (
    <div className="p-4">
      <h2 className="text-xl font-semibold mb-4">Available Donations</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {donations.map((item: any) => (
          <div key={item._id} className="p-4 border rounded shadow">
            <h3 className="font-bold">{item.type}</h3>
            <p>{item.description}</p>
            <p className="text-sm text-gray-500">Location: {item.location}</p>
            <p className="text-sm text-gray-500">Contact: {item.contact}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DonationsList;