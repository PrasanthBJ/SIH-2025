// File: src/Components/AuthForm.jsx
import React, { useState } from 'react';
import '/src/Styles/AuthForm.css'
import {TextField, Typography} from "@mui/material";

const AuthForm = () => {
    const [activeTab, setActiveTab] = useState('signin');
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');

    // Simulate API call
    const simulateAPICall = () => {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve({
                    token: 'mock-jwt-token-12345',
                    user: {
                        id: 1,
                        name: name || 'User',
                        email: email
                    }
                });
            }, 1500);
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage('');

        try {
            // Validation
            if (!email || !password) {
                throw new Error('Email and password are required');
            }

            if (activeTab === 'signup' && !name) {
                throw new Error('Name is required for registration');
            }

            // Simulate API call
            const result = await simulateAPICall();

            // Store token (in a real app, you might use context or redux)
            localStorage.setItem('token', result.token);
            localStorage.setItem('user', JSON.stringify(result.user));

            setMessage(activeTab === 'signup'
                ? 'Registration successful! Redirecting...'
                : 'Login successful! Redirecting...');

            // Simulate redirect
            setTimeout(() => {
                window.location.href = '/home';
            }, 2000);

        } catch (err) {
            setMessage(err.message || 'An error occurred. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-form">
                <h2 className="auth-title">Doc-Verifier</h2>

                <div className="tab-container">
                    <button
                        className={`tab-button ${activeTab === 'signin' ? 'active' : ''}`}
                        onClick={() => setActiveTab('signin')}
                    >
                        Sign In
                    </button>
                    <button
                        className={`tab-button ${activeTab === 'signup' ? 'active' : ''}`}
                        onClick={() => setActiveTab('signup')}
                    >
                        Sign Up
                    </button>
                </div>

                <form onSubmit={handleSubmit}>
                    {activeTab === 'signup' && (
                        <div className="form-group">

                            <TextField
                                id="name"
                                label={"Full Name"}
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                disabled={loading}
                                placeholder={"Full Name"}

                            />
                        </div>
                    )}

                    <div className="form-group">
                        <TextField
                            label={"Email"}
                            id="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            disabled={loading}
                            placeholder="Enter your email"
                        />
                    </div>

                    <div className="form-group">
                        <div className="password-input-container">
                            <TextField
                                type={showPassword ? "text" : "password"}
                                id="password"
                                label={"Password"}
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                disabled={loading}
                                placeholder="Enter your password"
                            />
                            <button
                                type="button"
                                className="password-toggle"
                                onClick={() => setShowPassword(!showPassword)}
                                disabled={loading}
                            >
                                {showPassword ? '🙈' : '👁️'}
                            </button>
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="submit-button"
                        disabled={loading}
                    >
                        {loading ? (
                            <span className="loading">Processing...</span>
                        ) : activeTab === 'signup' ? (
                            'Register'
                        ) : (
                            'Sign In'
                        )}
                    </button>

                    {message && (
                        <div className={`message ${message.includes('successful') ? 'success' : 'error'}`}>
                            {message}
                        </div>
                    )}
                </form>
            </div>
        </div>
    );
};

export default AuthForm;