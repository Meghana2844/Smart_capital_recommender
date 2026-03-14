import { useState } from "react";
import Navbar from "../../components/Navbar";
import { getRecommendations } from "../../utils/api";
import StartupRecommendations from "./StartupRecommendations";

const StartupDashboard = () => {
  const [formData, setFormData] = useState({
    description: "",
    industries: "",
    stage: "",
    country: "",
    funding_need: ""
  });

  const [results, setResults] = useState([]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const response = await getRecommendations({
      ...formData,
      funding_need: parseFloat(formData.funding_need)
    });

    setResults(response.data.recommendations);
  };

  return (
    <>
      <Navbar />
      <div className="container">
        <h2>Startup Dashboard</h2>

        <form onSubmit={handleSubmit}>
          <textarea
            name="description"
            placeholder="Startup description"
            onChange={handleChange}
            required
          />
          <input name="industries" placeholder="AI, Fintech" onChange={handleChange} />
          <input name="stage" placeholder="Seed" onChange={handleChange} />
          <input name="country" placeholder="India" onChange={handleChange} />
          <input name="funding_need" placeholder="200000" onChange={handleChange} />
          <button type="submit">Find Matches</button>
        </form>

        <StartupRecommendations results={results} />
      </div>
    </>
  );
};

export default StartupDashboard;