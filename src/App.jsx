// File: src/App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import AuthForm from "./Components/AuthForm";
import AdminDashboard from "./Components/LandingPage/AdminDashboard";
import UploadPage from "./Components/LandingPage/UploadPage";

function App() {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<AuthForm />} />
                <Route path="/dashboard" element={<AdminDashboard />} />
                <Route path="/upload" element={<UploadPage />} />
            </Routes>
        </Router>
    );
}

export default App;
