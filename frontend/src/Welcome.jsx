import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Welcome = () => {
    const navigate = useNavigate();
    const username = localStorage.getItem('rememberUser') || 'Admin';
    const isAuthenticated = localStorage.getItem('isAuthenticated');

    useEffect(() => {
        if (!isAuthenticated) {
            navigate('/');
        }
    }, [isAuthenticated, navigate]);

    const handleLogout = () => {
        localStorage.removeItem('isAuthenticated');
        navigate('/');
    };

    return (
        <div className="auth-card" style={{ textAlign: 'center' }}>
            <h1>Welcome, {username}!</h1>
            <p style={{ color: 'rgba(255,255,255,0.7)', marginBottom: '2rem' }}>
                You have successfully accessed the premium dashboard.
            </p>
            <div style={{
                background: 'var(--glass-bg)',
                padding: '2rem',
                borderRadius: '16px',
                marginBottom: '2rem',
                border: '1px solid var(--glass-border)'
            }}>
                <span style={{ fontSize: '3rem' }}>🛡️</span>
                <p style={{ marginTop: '1rem', fontWeight: '500' }}>Secure Session Active</p>
            </div>
            <button onClick={handleLogout} style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid var(--glass-border)' }}>
                Sign Out
            </button>
        </div>
    );
};

export default Welcome;
