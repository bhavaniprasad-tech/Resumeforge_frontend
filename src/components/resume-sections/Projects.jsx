import React from 'react';

const Projects = ({ data, onChange }) => {
  const addProject = () => {
    onChange([...data, { name: '', description: '', technologies: '', url: '' }]);
  };

  const updateProject = (index, field, value) => {
    const updated = data.map((proj, i) => i === index ? { ...proj, [field]: value } : proj);
    onChange(updated);
  };

  const removeProject = (index) => {
    onChange(data.filter((_, i) => i !== index));
  };

  return (
    <div className="bg-white shadow-md rounded p-4">
      <h2 className="text-xl font-semibold mb-4">Projects</h2>
      {data.map((proj, index) => (
        <div key={index} className="mb-4 p-4 border rounded">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-2">
            <input
              type="text"
              placeholder="Project Name"
              value={proj.name}
              onChange={(e) => updateProject(index, 'name', e.target.value)}
              className="p-2 border rounded"
            />
            <input
              type="url"
              placeholder="Project URL"
              value={proj.url}
              onChange={(e) => updateProject(index, 'url', e.target.value)}
              className="p-2 border rounded"
            />
          </div>
          <input
            type="text"
            placeholder="Technologies Used"
            value={proj.technologies}
            onChange={(e) => updateProject(index, 'technologies', e.target.value)}
            className="w-full p-2 border rounded mb-2"
          />
          <textarea
            placeholder="Description"
            value={proj.description}
            onChange={(e) => updateProject(index, 'description', e.target.value)}
            className="w-full p-2 border rounded mb-2"
            rows="3"
          />
          <button onClick={() => removeProject(index)} className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700">
            Remove
          </button>
        </div>
      ))}
      <button onClick={addProject} className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">
        Add Project
      </button>
    </div>
  );
};

export default Projects;