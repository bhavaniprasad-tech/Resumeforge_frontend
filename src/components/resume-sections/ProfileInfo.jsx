import React from 'react';

const ProfileInfo = ({ data, onChange }) => {
  const handleChange = (e) => {
    onChange({ ...data, [e.target.name]: e.target.value });
  };

  return (
    <div className="bg-white shadow-md rounded p-4">
      <h2 className="text-xl font-semibold mb-4">Profile Information</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <input
          type="text"
          name="fullName"
          placeholder="Full Name"
          value={data.fullName || ''}
          onChange={handleChange}
          className="p-2 border rounded"
        />
        <input
          type="text"
          name="designation"
          placeholder="Designation/Job Title"
          value={data.designation || ''}
          onChange={handleChange}
          className="p-2 border rounded"
        />
        <textarea
          name="summary"
          placeholder="Professional Summary"
          value={data.summary || ''}
          onChange={handleChange}
          className="p-2 border rounded col-span-2"
          rows="4"
        />
      </div>
    </div>
  );
};

export default ProfileInfo;