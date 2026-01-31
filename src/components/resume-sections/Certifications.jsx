import React from "react";

const Certifications = ({ data = [], onChange }) => {
  const addCertification = () => {
    onChange([...data, { title: "", issuer: "", year: "" }]);
  };

  const updateCertification = (index, field, value) => {
    const updated = data.map((cert, i) =>
      i === index ? { ...cert, [field]: value } : cert
    );
    onChange(updated);
  };

  const removeCertification = (index) => {
    onChange(data.filter((_, i) => i !== index));
  };

  return (
    <div className="bg-white shadow-md rounded p-4">
      <h2 className="text-xl font-semibold mb-4">Certifications</h2>

      {data.map((cert, index) => (
        <div key={index} className="border p-4 mb-4 rounded">
          <input
            className="p-2 border rounded w-full mb-2"
            placeholder="Title"
            value={cert.title}
            onChange={(e) =>
              updateCertification(index, "title", e.target.value)
            }
          />

          <input
            className="p-2 border rounded w-full mb-2"
            placeholder="Issuer"
            value={cert.issuer}
            onChange={(e) =>
              updateCertification(index, "issuer", e.target.value)
            }
          />

          <input
            className="p-2 border rounded w-full mb-2"
            placeholder="Year"
            value={cert.year}
            onChange={(e) =>
              updateCertification(index, "year", e.target.value)
            }
          />

          <button
            onClick={() => removeCertification(index)}
            className="bg-red-600 text-white px-3 py-1 rounded"
          >
            Remove
          </button>
        </div>
      ))}

      <button
        onClick={addCertification}
        className="bg-green-600 text-white px-4 py-2 rounded"
      >
        Add Certification
      </button>
    </div>
  );
};

export default Certifications;
