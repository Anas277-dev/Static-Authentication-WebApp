import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Dashboard.css';

const Dashboard = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Static logout: go back to login page
    navigate('/');
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-box">
        <h1>Welcome to the Dashboard</h1>
        <p>You have successfully logged in.</p>
        <button onClick={handleLogout}>Logout</button>
      </div>
    </div>
  );
};

export default Dashboard;
