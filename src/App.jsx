import React from "react";
import { Route, Routes } from "react-router-dom";

import Loginpage from "./Pages/Loginpage";
import GradePredictionLanding from "./Pages/LandingPage";
import HomePage from "./Pages/UserPage/HomePage";
import StudentDashboard from "./Pages/UserPage/UserPage";
import AdminLayout from "./Components/Admin/Pages/AdminLayout";
import Dashboard from "./Components/Admin/Pages/Dashboard";
import ReportCard from "./Components/ReportCard/ReportCard";
import PerformanceAnalysisPage from "./Components/PerformanceAnalysis/performance";
import GradePredictionInput from "./Pages/Gradeprediction";
import GradePredictionResult from "./Pages/GradePredictionResult";



function App() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<GradePredictionLanding />} />
      <Route path="/login" element={<Loginpage />} />
      <Route path="/user" element={<StudentDashboard />} />
      <Route path="/home" element={<HomePage />} />
      <Route path="/report" element={<ReportCard />} />
       <Route path="/performance" element={<PerformanceAnalysisPage />} />
       <Route path="/gradeinput" element={<GradePredictionInput />} />
        <Route path="/graderr" element={<GradePredictionResult />} />
      {/* <Route path="/dashboard" element={<StudentParentDashboard />} /> */}


      {/* Admin Routes using AdminLayout */}
      <Route
        path="/admin/dashboard"
        element={
          <AdminLayout>
            <Dashboard />
          </AdminLayout>
        }
      />
    </Routes>
  );
}

export default App;
