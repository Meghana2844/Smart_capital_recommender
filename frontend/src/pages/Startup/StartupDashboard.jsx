import { Link } from "react-router-dom";
import Navbar from "../../components/Navbar";

const StartupDashboard = () => {
  return (
    <>
      <Navbar />
      <div className="container">
        <div className="dashboard-hero">
          <h2>Welcome to Your Dashboard</h2>
          <p>Get personalized funding recommendations based on your startup profile</p>
          
          <Link to="/startup/register" className="primary-btn">
            Register Your Startup
          </Link>
        </div>
      </div>
    </>
  );
};

export default StartupDashboard;