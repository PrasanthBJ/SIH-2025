// File: src/Components/LandingPage.jsx
import React from 'react';
import '/src/Styles/AdminDashboard.css';
import { Button, Card, CardContent, Grid, Typography } from '@mui/material';
import {
    Security as SecurityIcon,
    Storage as DatabaseIcon,
    Speed as SpeedIcon
} from '@mui/icons-material';

const LandingPage = () => {
    return (
        <div className="landing-container">
            {/* Hero Section */}
            <section className="hero-section">
                <div className="hero-content">
                    <Typography variant="h2" component="h1" className="hero-title">
                        Authenticate Your Degree with Confidence
                    </Typography>
                    <Typography variant="h6" component="p" className="hero-subtitle">
                        Our platform provides a secure and reliable way to verify the authenticity of academic degrees
                        issued by higher education institutions across Jharkhand. Protect your credentials and ensure
                        your achievements are recognized.
                    </Typography>
                    <div className="hero-buttons">
                        <Button variant="contained" color="primary" size="large" className="cta-button">
                            Start Verification
                        </Button>
                        <Button variant="outlined" color="primary" size="large" className="cta-button">
                            Learn More
                        </Button>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="features-section">
                <Typography variant="h3" component="h2" className="section-title" align="center">
                    Key Features
                </Typography>
                <Typography variant="h6" component="p" className="section-subtitle" align="center">
                    Our system offers a comprehensive suite of tools to ensure the integrity of academic credentials.
                </Typography>

                <div className="features-container">
                    <Grid container spacing={4} className="features-grid">
                        <Grid item xs={12} md={4}>
                            <Card className="feature-card">
                                <div className="icon-dial">
                                    <SecurityIcon className="feature-icon" />
                                </div>
                                <CardContent className="feature-content">
                                    <Typography variant="h5" component="h3" className="feature-title">
                                        Secure Verification
                                    </Typography>
                                    <Typography variant="body1" className="feature-description">
                                        Utilizing advanced encryption and blockchain technology, we ensure the highest level of
                                        security for your degree verification.
                                    </Typography>
                                </CardContent>
                            </Card>
                        </Grid>

                        <Grid item xs={12} md={4}>
                            <Card className="feature-card">
                                <div className="icon-dial">
                                    <DatabaseIcon className="feature-icon" />
                                </div>
                                <CardContent className="feature-content">
                                    <Typography variant="h5" component="h3" className="feature-title">
                                        Comprehensive Database
                                    </Typography>
                                    <Typography variant="body1" className="feature-description">
                                        Access a vast and continuously updated database of degrees issued by accredited
                                        institutions in Jharkhand.
                                    </Typography>
                                </CardContent>
                            </Card>
                        </Grid>

                        <Grid item xs={12} md={4}>
                            <Card className="feature-card">
                                <div className="icon-dial">
                                    <SpeedIcon className="feature-icon" />
                                </div>
                                <CardContent className="feature-content">
                                    <Typography variant="h5" component="h3" className="feature-title">
                                        Instant Results
                                    </Typography>
                                    <Typography variant="body1" className="feature-description">
                                        Receive instant verification results, saving you time and providing immediate
                                        confirmation of your degree's authenticity.
                                    </Typography>
                                </CardContent>
                            </Card>
                        </Grid>
                    </Grid>
                </div>
            </section>

            {/* Footer Section */}
            <footer className="footer-section">
                <Typography variant="body2" className="footer-text">
                    © 2024 Degree Verification System. All rights reserved.
                </Typography>
            </footer>
        </div>
    );
};

export default LandingPage;