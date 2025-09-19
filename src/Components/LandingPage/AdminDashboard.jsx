import React, { useState } from "react";
import "/src/Styles/AdminDashboard.css";
import { useNavigate } from "react-router-dom";


function AdminDashboard() {
    const [menuOpen, setMenuOpen] = useState(false);
    const navigate = useNavigate();


    return (
        <div className="dashboard-container">
            {/* Navbar */}
            <nav className="navbar">
                <div className="nav-logo">Doc-Verifier</div>

                {/* Hamburger for small screens */}
                <div
                    className={`hamburger ${menuOpen ? "open" : ""}`}
                    onClick={() => setMenuOpen(!menuOpen)}
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </div>

                <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
                    <li>Home</li>
                    <li>About</li>
                    <li>Dashboard</li>
                    <li>Help</li>
                    <li className="logout-btn">Logout</li>
                </ul>
            </nav>

            {/* Dashboard Card */}
            <div className="dashboard-card">
                <h2 className="dashboard-title">Admin Dashboard</h2>
                <p className="dashboard-desc">
                    Welcome to the <b>Doc-Verifier</b> Admin Panel.
                    This platform was built as part of the <b>Smart India Hackathon</b> to
                    detect and prevent <b>fake degrees and forged certificates</b>.
                    As an admin, you can monitor verification requests, manage institutions,
                    track forgery alerts, and analyze reports for improved security.
                </p>

                {/* Dashboard Sections */}
                <div className="dashboard-grid">
                    <div className="dashboard-box">
                        <h3>Verification Requests</h3>
                        <p>View and approve/reject uploaded certificates.</p>
                        <button className="dashboard-btn"  onClick={() => navigate("/upload")}   >Open</button>
                    </div>

                    <div className="dashboard-box">
                        <h3>Forgery Alerts</h3>
                        <p>Track and investigate suspicious activities.</p>
                        <button className="dashboard-btn">View Alerts</button>
                    </div>

                    <div className="dashboard-box">
                        <h3>Analytics</h3>
                        <p>View trends, verification stats, and reports.</p>
                        <button className="dashboard-btn">View Analytics</button>
                    </div>

                    <div className="dashboard-box">
                        <h3>Institutions</h3>
                        <p>Manage universities, colleges, and partners.</p>
                        <button className="dashboard-btn">Manage</button>
                    </div>

                    <div className="dashboard-box">
                        <h3>Settings</h3>
                        <p>Configure access, security, and admin preferences.</p>
                        <button className="dashboard-btn">Configure</button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default AdminDashboard;
