import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getRecommendations } from "../../utils/api";

export default function StartupRegister() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    description: "",
    industries: "",
    stage: "",
    country: "",
    funding_need: ""
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await getRecommendations({
        ...formData,
        funding_need: parseFloat(formData.funding_need) || 0
      });

      navigate("/recommendations", {
        state: { results: response.data.recommendations }
      });
    } catch (error) {
      console.error("Failed to get recommendations:", error);
      setLoading(false);
    }
  };

  return (
    <div className="register-container">
      <div className="register-card">
        <h2>Startup Registration</h2>
        <p className="register-subtitle">Tell us about your startup to get matched with the best opportunities</p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Startup Description</label>
            <textarea
              name="description"
              placeholder="Describe your startup idea..."
              value={formData.description}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Industries</label>
              <input
                name="industries"
                placeholder="AI, Fintech, etc."
                value={formData.industries}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <label>Stage</label>
              <input
                name="stage"
                placeholder="Seed, Series A, etc."
                value={formData.stage}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Country</label>
              <input
                name="country"
                placeholder="India, USA, etc."
                value={formData.country}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <label>Funding Needed ($)</label>
              <input
                name="funding_need"
                type="number"
                placeholder="500000"
                value={formData.funding_need}
                onChange={handleChange}
              />
            </div>
          </div>

          <button type="submit" disabled={loading}>
            {loading ? "Finding Matches..." : "Find Matches"}
          </button>
        </form>
      </div>
    </div>
  );
}
