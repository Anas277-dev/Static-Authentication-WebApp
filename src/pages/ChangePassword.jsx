import React from 'react';
import { Link } from 'react-router-dom';
import './ChangePassword.css';

const ChangePassword = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Password changed successfully (UI only)');
  };

  return (
    <div className="change-container">
      <form className="change-form" onSubmit={handleSubmit}>
        <h2>Change Password</h2>

        <input type="password" id="current" placeholder="Enter current password" required />

        <input type="password" id="new" placeholder="Enter new password" required />

        <input type="password" id="confirm" placeholder="Confirm new password" required />

        <button type="submit">Update Password</button>

        <div className="form-links">
          <Link to="/">Back to Login</Link>
        </div>
      </form>
    </div>
  );
};

export default ChangePassword;
