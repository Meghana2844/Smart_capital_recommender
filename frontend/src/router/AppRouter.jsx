import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import Login from "../pages/Auth/Login";
import Signup from "../pages/Auth/Signup";
import StartupDashboard from "../pages/Startup/StartupDashboard";
import StartupRegister from "../pages/Startup/StartupRegister";
import RecommendationsPage from "../pages/Startup/RecommendationsPage";

const AppRouter = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={<StartupDashboard />} />
        <Route path="/startup/register" element={<StartupRegister />} />
        <Route path="/recommendations" element={<RecommendationsPage />} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRouter;