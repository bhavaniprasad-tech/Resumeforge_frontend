import React, { useState } from 'react';

const Interests = ({ data, onChange }) => {
  const [newInterest, setNewInterest] = useState('');

  const addInterest = () => {
    if (newInterest.trim()) {
      onChange([...data, newInterest.trim()]);
      setNewInterest('');
    }
  };

  const removeInterest = (index) => {
    onChange(data.filter((_, i) => i !== index));
  };

  return (
    <div className="bg-white shadow-md rounded p-4">
      <h2 className="text-xl font-semibold mb-4">Interests</h2>
      <div className="mb-4">
        <input
          type="text"
          placeholder="Add an interest"
          value={newInterest}
          onChange={(e) => setNewInterest(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && addInterest()}
          className="p-2 border rounded mr-2"
        />
        <button onClick={addInterest} className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
          Add
        </button>
      </div>
      <div className="flex flex-wrap gap-2">
        {data.map((interest, index) => (
          <span key={index} className="bg-gray-200 px-3 py-1 rounded flex items-center">
            {interest}
            <button onClick={() => removeInterest(index)} className="ml-2 text-red-600 hover:text-red-800">
              ×
            </button>
          </span>
        ))}
      </div>
    </div>
  );
};

export default Interests;