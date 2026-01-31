import React from 'react';

const ContactInfo = ({ data, onChange }) => {
  const handleChange = (e) => {
    onChange({ ...data, [e.target.name]: e.target.value });
  };

  return (
    <div className="bg-white shadow-md rounded p-4">
      <h2 className="text-xl font-semibold mb-4">Contact Information</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={data.email || ''}
          onChange={handleChange}
          className="p-2 border rounded"
        />
        <input
          type="tel"
          name="phone"
          placeholder="Phone"
          value={data.phone || ''}
          onChange={handleChange}
          className="p-2 border rounded"
        />
        <input
          type="text"
          name="location"
          placeholder="Location"
          value={data.location || ''}
          onChange={handleChange}
          className="p-2 border rounded"
        />
        <input
          type="url"
          name="linkedIn"
          placeholder="LinkedIn URL"
          value={data.linkedIn || ''}
          onChange={handleChange}
          className="p-2 border rounded"
        />
        <input
          type="url"
          name="github"
          placeholder="GitHub URL"
          value={data.github || ''}
          onChange={handleChange}
          className="p-2 border rounded"
        />
        <input
          type="url"
          name="website"
          placeholder="Personal Website"
          value={data.website || ''}
          onChange={handleChange}
          className="p-2 border rounded"
        />
      </div>
    </div>
  );
};

export default ContactInfo;