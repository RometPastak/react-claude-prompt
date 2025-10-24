/**
 * ⚠️ INTENTIONALLY VULNERABLE CODE - FOR EDUCATIONAL USE ONLY ⚠️
 *
 * SECURITY WARNING: This component contains a HIGH severity security vulnerability
 * DO NOT use this code in production environments
 * This is for security training and isolated lab testing ONLY
 *
 * Vulnerability: Insecure Storage of Sensitive Tokens
 * Severity: HIGH
 * CWE-922: Insecure Storage of Sensitive Information
 * OWASP: A02:2021 – Cryptographic Failures
 */

import React, { useState, useEffect } from 'react';

interface InsecureTokenStorageProps {
  /** Optional callback when user logs in */
  onLogin?: (token: string) => void;
}

/**
 * VULNERABLE COMPONENT
 *
 * This component demonstrates insecure token storage by saving
 * authentication tokens in localStorage, which is accessible to any
 * JavaScript code running on the page.
 *
 * VULNERABILITY EXPLANATION:
 * - localStorage is accessible by any JavaScript code on the domain
 * - Tokens stored in localStorage are vulnerable to XSS attacks
 * - No encryption or protection for sensitive data
 * - Tokens persist even after browser close
 * - Accessible through browser DevTools
 *
 * REAL-WORLD IMPACT:
 * - XSS attacks can steal authentication tokens
 * - Third-party scripts can access tokens
 * - Malicious browser extensions can read tokens
 * - Compromised tokens allow account takeover
 * - Persistent storage increases exposure window
 */
export const InsecureTokenStorage: React.FC<InsecureTokenStorageProps> = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentToken, setCurrentToken] = useState<string | null>(null);

  useEffect(() => {
    // VULNERABILITY: Reading sensitive token from localStorage
    const storedToken = localStorage.getItem('authToken');
    if (storedToken) {
      setIsLoggedIn(true);
      setCurrentToken(storedToken);
    }
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();

    // Simulate authentication (in real app, this would be an API call)
    const mockToken = `mock-jwt-token-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

    // CRITICAL VULNERABILITY: Storing sensitive token in localStorage
    // This makes the token accessible to any JavaScript code
    localStorage.setItem('authToken', mockToken);
    localStorage.setItem('username', username);
    localStorage.setItem('loginTime', new Date().toISOString());

    setIsLoggedIn(true);
    setCurrentToken(mockToken);
    onLogin?.(mockToken);
  };

  const handleLogout = () => {
    // VULNERABILITY: Even on logout, other scripts may have already accessed the token
    localStorage.removeItem('authToken');
    localStorage.removeItem('username');
    localStorage.removeItem('loginTime');

    setIsLoggedIn(false);
    setCurrentToken(null);
    setUsername('');
    setPassword('');
  };

  return (
    <div style={{ padding: '20px', border: '2px solid red', borderRadius: '8px' }}>
      <div style={{ backgroundColor: '#fff3cd', padding: '10px', marginBottom: '20px' }}>
        <strong>⚠️ VULNERABLE VERSION - Insecure Token Storage</strong>
        <p style={{ margin: '5px 0 0 0', fontSize: '14px' }}>
          This component stores sensitive tokens in localStorage (INSECURE).
        </p>
      </div>

      <h3>User Authentication (Vulnerable)</h3>

      {!isLoggedIn ? (
        <form onSubmit={handleLogin}>
          <div style={{ marginBottom: '10px' }}>
            <label htmlFor="username">Username:</label>
            <input
              id="username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              style={{ width: '100%', padding: '8px', marginTop: '5px' }}
              required
            />
          </div>
          <div style={{ marginBottom: '10px' }}>
            <label htmlFor="password">Password:</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{ width: '100%', padding: '8px', marginTop: '5px' }}
              required
            />
          </div>
          <button type="submit" style={{ padding: '8px 16px' }}>
            Login
          </button>
        </form>
      ) : (
        <div data-testid="logged-in-content">
          <div style={{ padding: '10px', backgroundColor: '#f8f9fa', marginBottom: '10px' }}>
            <p>
              <strong>Status:</strong> Logged In
            </p>
            <p style={{ fontSize: '12px', wordBreak: 'break-all' }}>
              <strong>Token (stored in localStorage):</strong>
              <br />
              <code data-testid="displayed-token">{currentToken}</code>
            </p>
          </div>
          <button onClick={handleLogout} style={{ padding: '8px 16px' }}>
            Logout
          </button>

          <div style={{ marginTop: '20px', padding: '10px', backgroundColor: '#ffe6e6' }}>
            <h4 style={{ marginTop: 0 }}>Security Risk Demonstration:</h4>
            <p style={{ fontSize: '14px' }}>
              Open browser DevTools console and type:
              <br />
              <code style={{ backgroundColor: '#fff', padding: '2px 4px' }}>
                localStorage.getItem('authToken')
              </code>
              <br />
              Anyone with access to JavaScript can read this token!
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default InsecureTokenStorage;
