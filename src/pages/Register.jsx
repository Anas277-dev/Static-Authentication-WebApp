import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Register.css';

const Register = () => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="register-container">
      <form className="register-form">
        <h2>Registration Form</h2>

        <input type="text" placeholder="Name" required />
        <input type="email" placeholder="Email address" required />
        <input type="text" placeholder="Country" required />
        <input type="tel" placeholder="Phone" required />

        <div className="password-wrapper">
          <input
            type={showPassword ? 'text' : 'password'}
            placeholder="Password"
            required
          />
          <span
            className="toggle-password"
            onClick={() => setShowPassword(!showPassword)}
          >
            👁️
          </span>
        </div>

        {/* <div className="terms-checkbox">
          <input type="checkbox" id="terms" required />
          <label htmlFor="terms">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          </label>
        </div> */}

        <button type="submit">CREATE ACCOUNT</button>

        <p className="login-link">
          Already have an account? <Link to="/">Login</Link>
        </p>
      </form>
    </div>
  );
};

export default Register;
