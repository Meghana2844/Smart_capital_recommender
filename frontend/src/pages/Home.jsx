import Navbar from "../components/Navbar";

import { Link } from "react-router-dom";


const Home = () => {
  return (
    <>
      <Navbar />

      <div className="home-hero">
        <h1>AI-Powered Startup Matching Platform</h1>
        <p>
          Find the right Investors, Incubators, and Government Grants
          using our Hybrid Transformer-Based Recommendation Engine.
        </p>

        <div className="hero-buttons">
          <Link to="/signup" className="primary-btn">
            Get Started
          </Link>
          <Link to="/login" className="secondary-btn">
            Login
          </Link>
        </div>
      </div>

      <div className="features-section">
        <h2>Why Choose Startup Match AI?</h2>

        <div className="features-grid">
          <div className="feature-card">
            <h3>🧠 AI Hybrid Matching</h3>
            <p>
              Combines Transformer-based semantic similarity with
              structured scoring for accurate ecosystem matching.
            </p>
          </div>

          <div className="feature-card">
            <h3>⚖️ Balanced Recommendations</h3>
            <p>
              Get curated Investors, Incubators, and Grants
              without dominance bias.
            </p>
          </div>

          <div className="feature-card">
            <h3>📊 Confidence Scores</h3>
            <p>
              Transparent percentage-based match score
              for better decision making.
            </p>
          </div>

          <div className="feature-card">
            <h3>🌍 Global Ecosystem</h3>
            <p>
              Connect with funding opportunities
              from around the world.
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;