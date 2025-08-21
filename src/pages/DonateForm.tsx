import React, { useState } from 'react';

const DonateForm = () => {
  const [form, setForm] = useState({
    type: "", description: "", location: "", donorName: "", contact: ""
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetch("http://localhost:5000/api/donations", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    });
    alert("Thank you for your donation!");
    setForm({ type: "", description: "", location: "", donorName: "", contact: "" });
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-lg mx-auto p-4">
      <h2 className="text-xl font-semibold mb-4">Donate Now</h2>
      <input className="w-full mb-2 p-2 border" name="type" placeholder="Type (e.g. Food, Clothes)" value={form.type} onChange={handleChange} required />
      <textarea className="w-full mb-2 p-2 border" name="description" placeholder="Description" value={form.description} onChange={handleChange} />
      <input className="w-full mb-2 p-2 border" name="location" placeholder="Location" value={form.location} onChange={handleChange} required />
      <input className="w-full mb-2 p-2 border" name="donorName" placeholder="Your Name" value={form.donorName} onChange={handleChange} />
      <input className="w-full mb-2 p-2 border" name="contact" placeholder="Contact Info" value={form.contact} onChange={handleChange} />
      <button type="submit" className="bg-blue-600 text-white px-4 py-2">Submit</button>
    </form>
  );
};

export default DonateForm;