import React from 'react';
import { Link } from 'react-router-dom';
import './ForgotPassword.css';

const ForgotPassword = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Password reset link sent (UI only)');
  };

  return (
    <div className="forgot-container">
      <form className="forgot-form" onSubmit={handleSubmit}>
        <h2>Forgot Password</h2>

        
        <input type="email" id="email" placeholder="Enter your email" required />

        <button type="submit">Send Reset Link</button>

        <div className="form-links">
          <Link to="/">Back to Login</Link>
        </div>
      </form>
    </div>
  );
};

export default ForgotPassword;
