import React from 'react';

const Languages = ({ data, onChange }) => {
  const addLanguage = () => {
    onChange([...data, { name: '', proficiency: '' }]);
  };

  const updateLanguage = (index, field, value) => {
    const updated = data.map((lang, i) => i === index ? { ...lang, [field]: value } : lang);
    onChange(updated);
  };

  const removeLanguage = (index) => {
    onChange(data.filter((_, i) => i !== index));
  };

  return (
    <div className="bg-white shadow-md rounded p-4">
      <h2 className="text-xl font-semibold mb-4">Languages</h2>
      {data.map((lang, index) => (
        <div key={index} className="mb-4 p-4 border rounded">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-2">
            <input
              type="text"
              placeholder="Language"
              value={lang.name}
              onChange={(e) => updateLanguage(index, 'name', e.target.value)}
              className="p-2 border rounded"
            />
            <select
              value={lang.proficiency}
              onChange={(e) => updateLanguage(index, 'proficiency', e.target.value)}
              className="p-2 border rounded"
            >
              <option value="">Select Proficiency</option>
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
              <option value="Native">Native</option>
            </select>
          </div>
          <button onClick={() => removeLanguage(index)} className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700">
            Remove
          </button>
        </div>
      ))}
      <button onClick={addLanguage} className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">
        Add Language
      </button>
    </div>
  );
};

export default Languages;