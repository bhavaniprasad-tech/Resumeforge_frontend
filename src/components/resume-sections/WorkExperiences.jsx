import React from 'react';

const WorkExperiences = ({ data, onChange }) => {
  const addExperience = () => {
    onChange([...data, { company: '', position: '', startDate: '', endDate: '', description: '' }]);
  };

  const updateExperience = (index, field, value) => {
    const updated = data.map((exp, i) => i === index ? { ...exp, [field]: value } : exp);
    onChange(updated);
  };

  const removeExperience = (index) => {
    onChange(data.filter((_, i) => i !== index));
  };

  return (
    <div className="bg-white shadow-md rounded p-4">
      <h2 className="text-xl font-semibold mb-4">Work Experience</h2>
      {data.map((exp, index) => (
        <div key={index} className="mb-4 p-4 border rounded">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-2">
            <input
              type="text"
              placeholder="Company"
              value={exp.company}
              onChange={(e) => updateExperience(index, 'company', e.target.value)}
              className="p-2 border rounded"
            />
            <input
              type="text"
              placeholder="Position"
              value={exp.position}
              onChange={(e) => updateExperience(index, 'position', e.target.value)}
              className="p-2 border rounded"
            />
            <input
              type="date"
              placeholder="Start Date"
              value={exp.startDate}
              onChange={(e) => updateExperience(index, 'startDate', e.target.value)}
              className="p-2 border rounded"
            />
            <input
              type="date"
              placeholder="End Date"
              value={exp.endDate}
              onChange={(e) => updateExperience(index, 'endDate', e.target.value)}
              className="p-2 border rounded"
            />
          </div>
          <textarea
            placeholder="Description"
            value={exp.description}
            onChange={(e) => updateExperience(index, 'description', e.target.value)}
            className="w-full p-2 border rounded mb-2"
            rows="3"
          />
          <button onClick={() => removeExperience(index)} className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700">
            Remove
          </button>
        </div>
      ))}
      <button onClick={addExperience} className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">
        Add Experience
      </button>
    </div>
  );
};

export default WorkExperiences;