import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function StartupRegister() {
  const navigate = useNavigate();

  const [sector, setSector] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    navigate("/startup/recommendations", {
      state: { sector, description },
    });
  };

  return (
    <div className="p-8 max-w-2xl mx-auto">
      <h2 className="text-3xl font-bold mb-6">Startup Registration</h2>

      <form className="space-y-4" onSubmit={handleSubmit}>
        <input
          className="w-full border p-3 rounded"
          placeholder="Sector (AI, Fintech, etc.)"
          value={sector}
          onChange={(e) => setSector(e.target.value)}
          required
        />

        <textarea
          className="w-full border p-3 rounded"
          placeholder="Short Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <button className="bg-blue-600 hover:bg-blue-700 text-white p-3 rounded w-full">
          Submit
        </button>
      </form>
    </div>
  );
}
