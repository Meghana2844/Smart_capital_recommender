import { useLocation } from "react-router-dom";
import Navbar from "../../components/Navbar";
import StartupRecommendations from "./StartupRecommendations";

const RecommendationsPage = () => {
  const location = useLocation();
  const results = location.state?.results || [];

  return (
    <>
      <Navbar />
      <div className="container">
        <StartupRecommendations results={results} />
      </div>
    </>
  );
};

export default RecommendationsPage;
