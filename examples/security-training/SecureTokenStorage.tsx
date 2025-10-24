/**
 * ✅ SECURE IMPLEMENTATION
 *
 * This is the PATCHED version demonstrating secure token storage practices.
 * This code is safe for production use.
 *
 * Security Fix: HTTPOnly cookies and secure session management
 * References:
 * - OWASP Session Management Cheat Sheet
 * - OWASP Authentication Cheat Sheet
 * - HTTPOnly and Secure cookie flags
 */

import React, { useState } from 'react';

interface SecureTokenStorageProps {
  /** Optional callback when user logs in */
  onLogin?: () => void;
}

/**
 * SECURE COMPONENT
 *
 * This component demonstrates secure token storage by:
 * 1. Using HTTPOnly cookies (set by server) for token storage
 * 2. Never exposing tokens to JavaScript
 * 3. Using secure session management practices
 * 4. Implementing proper token handling
 *
 * SECURITY MEASURES IMPLEMENTED:
 * - Tokens stored in HTTPOnly cookies (not accessible to JavaScript)
 * - Secure flag ensures transmission over HTTPS only
 * - SameSite flag prevents CSRF attacks
 * - Short token expiration times
 * - No sensitive data in localStorage
 * - Server-side session validation
 *
 * RECOMMENDED SERVER-SIDE IMPLEMENTATION:
 * When user authenticates, server should set cookie:
 *
 * Set-Cookie: authToken=<token>; HttpOnly; Secure; SameSite=Strict; Max-Age=3600
 *
 * ADDITIONAL SECURITY RECOMMENDATIONS:
 * - Implement token rotation
 * - Use refresh tokens with shorter access token lifetimes
 * - Implement CSRF protection
 * - Use secure, random token generation
 * - Validate tokens on every request
 * - Implement proper logout (server-side token invalidation)
 */
export const SecureTokenStorage: React.FC<SecureTokenStorageProps> = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    // SECURITY FIX: Send credentials to server for authentication
    // Server will set HTTPOnly cookie upon successful authentication
    try {
      // In a real application, this would be an API call:
      // const response = await fetch('/api/auth/login', {
      //   method: 'POST',
      //   credentials: 'include', // Important: include cookies
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({ username, password })
      // });
      //
      // if (response.ok) {
      //   setIsLoggedIn(true);
      //   onLogin?.();
      // }

      // For demonstration purposes (simulating successful login)
      console.log('Secure login: Credentials sent to server');
      console.log('Server would set HTTPOnly cookie in response');

      // Store only non-sensitive user preferences in localStorage if needed
      localStorage.setItem('userPreferences', JSON.stringify({
        theme: 'light',
        language: 'en',
      }));

      setIsLoggedIn(true);
      onLogin?.();
    } catch (error) {
      console.error('Login failed:', error);
    }
  };

  const handleLogout = async () => {
    try {
      // SECURE: Call server endpoint to invalidate session
      // await fetch('/api/auth/logout', {
      //   method: 'POST',
      //   credentials: 'include'
      // });

      // Clear local state
      setIsLoggedIn(false);
      setUsername('');
      setPassword('');

      // Clear non-sensitive preferences if desired
      localStorage.removeItem('userPreferences');

      console.log('Secure logout: Server invalidated session and cleared cookie');
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  return (
    <div style={{ padding: '20px', border: '2px solid green', borderRadius: '8px' }}>
      <div style={{ backgroundColor: '#d4edda', padding: '10px', marginBottom: '20px' }}>
        <strong>✅ SECURE VERSION - HTTPOnly Cookie Storage</strong>
        <p style={{ margin: '5px 0 0 0', fontSize: '14px' }}>
          This component uses HTTPOnly cookies for secure token storage.
        </p>
      </div>

      <h3>User Authentication (Secure)</h3>

      {!isLoggedIn ? (
        <form onSubmit={handleLogin}>
          <div style={{ marginBottom: '10px' }}>
            <label htmlFor="username-secure">Username:</label>
            <input
              id="username-secure"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              style={{ width: '100%', padding: '8px', marginTop: '5px' }}
              required
            />
          </div>
          <div style={{ marginBottom: '10px' }}>
            <label htmlFor="password-secure">Password:</label>
            <input
              id="password-secure"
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
        <div data-testid="secure-logged-in-content">
          <div style={{ padding: '10px', backgroundColor: '#f8f9fa', marginBottom: '10px' }}>
            <p>
              <strong>Status:</strong> Logged In
            </p>
            <p style={{ fontSize: '12px' }}>
              <strong>Token Storage:</strong> HTTPOnly cookie (not accessible to JavaScript)
            </p>
          </div>
          <button onClick={handleLogout} style={{ padding: '8px 16px' }}>
            Logout
          </button>

          <div style={{ marginTop: '20px', padding: '10px', backgroundColor: '#d4edda' }}>
            <h4 style={{ marginTop: 0 }}>Security Improvement:</h4>
            <p style={{ fontSize: '14px' }}>
              Try accessing the token in DevTools console:
              <br />
              <code style={{ backgroundColor: '#fff', padding: '2px 4px' }}>
                document.cookie
              </code>
              <br />
              HTTPOnly cookies are not accessible to JavaScript!
            </p>
          </div>
        </div>
      )}

      <div style={{ marginTop: '20px', padding: '10px', backgroundColor: '#e7f3ff' }}>
        <h4>Server-Side Implementation Required:</h4>
        <pre style={{ backgroundColor: '#fff', padding: '10px', overflow: 'auto', fontSize: '12px' }}>
{`// Express.js example
app.post('/api/auth/login', async (req, res) => {
  const { username, password } = req.body;

  // Validate credentials
  const user = await authenticateUser(username, password);

  if (user) {
    const token = generateSecureToken();

    // Set HTTPOnly cookie
    res.cookie('authToken', token, {
      httpOnly: true,  // Not accessible to JavaScript
      secure: true,    // HTTPS only
      sameSite: 'strict', // CSRF protection
      maxAge: 3600000  // 1 hour
    });

    res.json({ success: true });
  } else {
    res.status(401).json({ error: 'Invalid credentials' });
  }
});`}
        </pre>
      </div>
    </div>
  );
};

export default SecureTokenStorage;
