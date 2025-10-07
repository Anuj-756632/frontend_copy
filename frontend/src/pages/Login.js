import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import NavBar from '../components/NavBar';
import './Login.css';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isForgotPassword, setIsForgotPassword] = useState(false);
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isForgotPassword) {
      if (newPassword !== confirmPassword) {
        alert('Passwords do not match.');
        return;
      }
      try {
        const response = await fetch('http://localhost:8087/user/update/password', {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ email, password: newPassword })
        });
        const result = await response.text();
        if (response.ok) {
          alert('Password updated successfully!');
          setIsForgotPassword(false);
          setNewPassword('');
          setConfirmPassword('');
        } else {
          alert('Failed to update password: ' + result);
        }
      } catch (error) {
        alert('Error updating password.');
      }
    } else {
      try {
        const response = await fetch('http://localhost:8087/user/login', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ email, password })
        });
        const result = await response.text();
        if (response.ok) {
          alert('Login successful!');
          // Store token or redirect
          localStorage.setItem('token', result);
        } else {
          alert('Login failed: ' + result);
        }
      } catch (error) {
        alert('Error logging in.');
      }
    }
  };

  return (
    <div className="login">
      <NavBar />
      <div className="login-container">
        <h2>{isForgotPassword ? 'Reset Password' : 'Login to Your Account'}</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          {!isForgotPassword && (
            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          )}
          {isForgotPassword && (
            <>
              <div className="form-group">
                <label htmlFor="newPassword">New Password</label>
                <input
                  type="password"
                  id="newPassword"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="confirmPassword">Confirm New Password</label>
                <input
                  type="password"
                  id="confirmPassword"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                />
              </div>
            </>
          )}
          <button type="submit" className="login-button">
            {isForgotPassword ? 'Reset Password' : 'Login'}
          </button>
        </form>
        {!isForgotPassword && (
          <p>
            <a href="#" onClick={(e) => { e.preventDefault(); setIsForgotPassword(true); }}>
              Forgot Password?
            </a>
          </p>
        )}
        {isForgotPassword && (
          <p>
            <a href="#" onClick={(e) => { e.preventDefault(); setIsForgotPassword(false); }}>
              Back to Login
            </a>
          </p>
        )}
        <p>Don't have an account? <Link to="/register">Sign up</Link></p>
      </div>
    </div>
  );
};

export default Login;
