import React, { useState } from "react";

const Skills = ({ data = [], onChange }) => {
  const [newSkill, setNewSkill] = useState("");

  const addSkill = () => {
    if (!newSkill.trim()) return;

    onChange([
      ...data,
      {
        name: newSkill.trim(),
        progress: 80,
      },
    ]);

    setNewSkill("");
  };

  const removeSkill = (index) => {
    onChange(data.filter((_, i) => i !== index));
  };

  return (
    <div className="bg-white shadow-md rounded p-4">
      <h2 className="text-xl font-semibold mb-4">Skills</h2>

      <div className="flex gap-2 mb-4">
        <input
          type="text"
          placeholder="Add skill"
          value={newSkill}
          onChange={(e) => setNewSkill(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addSkill()}
          className="p-2 border rounded flex-1"
        />
        <button
          onClick={addSkill}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Add
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {data.map((skill, index) => (
          <span
            key={index}
            className="bg-gray-200 px-3 py-1 rounded flex items-center"
          >
            {skill.name}
            <button
              onClick={() => removeSkill(index)}
              className="ml-2 text-red-600"
            >
              ×
            </button>
          </span>
        ))}
      </div>
    </div>
  );
};

export default Skills;
