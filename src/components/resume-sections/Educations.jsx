import React from "react";

const Educations = ({ data = [], onChange }) => {
  const addEducation = () => {
    onChange([
      ...data,
      {
        institution: "",
        degree: "",
        startDate: "",
        endDate: "",
      },
    ]);
  };

  const updateEducation = (index, field, value) => {
    const updated = data.map((edu, i) =>
      i === index ? { ...edu, [field]: value } : edu
    );
    onChange(updated);
  };

  const removeEducation = (index) => {
    onChange(data.filter((_, i) => i !== index));
  };

  return (
    <div className="bg-white shadow-md rounded p-4">
      <h2 className="text-xl font-semibold mb-4">Education</h2>

      {data.map((edu, index) => (
        <div key={index} className="border p-4 mb-4 rounded">
          <input
            className="p-2 border rounded w-full mb-2"
            placeholder="Institution"
            value={edu.institution}
            onChange={(e) =>
              updateEducation(index, "institution", e.target.value)
            }
          />

          <input
            className="p-2 border rounded w-full mb-2"
            placeholder="Degree"
            value={edu.degree}
            onChange={(e) =>
              updateEducation(index, "degree", e.target.value)
            }
          />

          <input
            type="date"
            className="p-2 border rounded w-full mb-2"
            value={edu.startDate}
            onChange={(e) =>
              updateEducation(index, "startDate", e.target.value)
            }
          />

          <input
            type="date"
            className="p-2 border rounded w-full mb-2"
            value={edu.endDate}
            onChange={(e) =>
              updateEducation(index, "endDate", e.target.value)
            }
          />

          <button
            onClick={() => removeEducation(index)}
            className="bg-red-600 text-white px-3 py-1 rounded"
          >
            Remove
          </button>
        </div>
      ))}

      <button
        onClick={addEducation}
        className="bg-green-600 text-white px-4 py-2 rounded"
      >
        Add Education
      </button>
    </div>
  );
};

export default Educations;
