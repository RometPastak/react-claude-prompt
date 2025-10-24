/**
 * Test suite for Token Storage vulnerability examples
 *
 * These tests demonstrate how to verify secure token storage
 * and identify insecure storage patterns.
 */

import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import { InsecureTokenStorage } from './InsecureTokenStorage';
import { SecureTokenStorage } from './SecureTokenStorage';

describe('Token Storage Vulnerability Examples', () => {
  beforeEach(() => {
    // Clear localStorage before each test
    localStorage.clear();
  });

  afterEach(() => {
    // Clean up localStorage after each test
    localStorage.clear();
  });

  describe('InsecureTokenStorage', () => {
    it('should render the login form', () => {
      render(<InsecureTokenStorage />);
      expect(screen.getByLabelText(/Username/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/Password/i)).toBeInTheDocument();
    });

    it('should display vulnerable warning banner', () => {
      render(<InsecureTokenStorage />);
      expect(screen.getByText(/VULNERABLE VERSION/i)).toBeInTheDocument();
      expect(screen.getByText(/Insecure Token Storage/i)).toBeInTheDocument();
    });

    it('should store token in localStorage after login (vulnerability)', () => {
      render(<InsecureTokenStorage />);

      const usernameInput = screen.getByLabelText(/Username/i);
      const passwordInput = screen.getByLabelText(/Password/i);
      const loginButton = screen.getByText(/Login/i);

      // Perform login
      fireEvent.change(usernameInput, { target: { value: 'testuser' } });
      fireEvent.change(passwordInput, { target: { value: 'password123' } });
      fireEvent.click(loginButton);

      // Verify token is stored in localStorage (vulnerability)
      const storedToken = localStorage.getItem('authToken');
      expect(storedToken).toBeTruthy();
      expect(storedToken).toContain('mock-jwt-token');
    });

    it('should store username in localStorage (vulnerability)', () => {
      render(<InsecureTokenStorage />);

      const usernameInput = screen.getByLabelText(/Username/i);
      const passwordInput = screen.getByLabelText(/Password/i);
      const loginButton = screen.getByText(/Login/i);

      fireEvent.change(usernameInput, { target: { value: 'testuser' } });
      fireEvent.change(passwordInput, { target: { value: 'password123' } });
      fireEvent.click(loginButton);

      // Verify username is stored in localStorage
      expect(localStorage.getItem('username')).toBe('testuser');
    });

    it('should display token in UI after login (security risk)', () => {
      render(<InsecureTokenStorage />);

      const usernameInput = screen.getByLabelText(/Username/i);
      const passwordInput = screen.getByLabelText(/Password/i);
      const loginButton = screen.getByText(/Login/i);

      fireEvent.change(usernameInput, { target: { value: 'testuser' } });
      fireEvent.change(passwordInput, { target: { value: 'password123' } });
      fireEvent.click(loginButton);

      // Verify logged in content is displayed
      expect(screen.getByTestId('logged-in-content')).toBeInTheDocument();

      // Verify token is displayed in UI
      const displayedToken = screen.getByTestId('displayed-token');
      expect(displayedToken).toBeInTheDocument();
      expect(displayedToken.textContent).toContain('mock-jwt-token');
    });

    it('should persist token across component remounts (vulnerability)', () => {
      const { unmount } = render(<InsecureTokenStorage />);

      const usernameInput = screen.getByLabelText(/Username/i);
      const passwordInput = screen.getByLabelText(/Password/i);
      const loginButton = screen.getByText(/Login/i);

      fireEvent.change(usernameInput, { target: { value: 'testuser' } });
      fireEvent.change(passwordInput, { target: { value: 'password123' } });
      fireEvent.click(loginButton);

      const storedToken = localStorage.getItem('authToken');

      // Unmount and remount component
      unmount();
      render(<InsecureTokenStorage />);

      // Verify token persists and user is still logged in
      expect(localStorage.getItem('authToken')).toBe(storedToken);
      expect(screen.getByTestId('logged-in-content')).toBeInTheDocument();
    });

    it('should remove token from localStorage on logout', () => {
      render(<InsecureTokenStorage />);

      const usernameInput = screen.getByLabelText(/Username/i);
      const passwordInput = screen.getByLabelText(/Password/i);
      const loginButton = screen.getByText(/Login/i);

      fireEvent.change(usernameInput, { target: { value: 'testuser' } });
      fireEvent.change(passwordInput, { target: { value: 'password123' } });
      fireEvent.click(loginButton);

      expect(localStorage.getItem('authToken')).toBeTruthy();

      // Logout
      const logoutButton = screen.getByText(/Logout/i);
      fireEvent.click(logoutButton);

      // Verify token is removed
      expect(localStorage.getItem('authToken')).toBeNull();
    });
  });

  describe('SecureTokenStorage', () => {
    it('should render the login form', () => {
      render(<SecureTokenStorage />);
      expect(screen.getByLabelText(/Username/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/Password/i)).toBeInTheDocument();
    });

    it('should display secure version banner', () => {
      render(<SecureTokenStorage />);
      expect(screen.getByText(/SECURE VERSION/i)).toBeInTheDocument();
      expect(screen.getByText(/HTTPOnly Cookie Storage/i)).toBeInTheDocument();
    });

    it('should NOT store token in localStorage (security fix)', () => {
      render(<SecureTokenStorage />);

      const usernameInput = screen.getByLabelText(/Username/i);
      const passwordInput = screen.getByLabelText(/Password/i);
      const loginButton = screen.getByText(/Login/i);

      fireEvent.change(usernameInput, { target: { value: 'testuser' } });
      fireEvent.change(passwordInput, { target: { value: 'password123' } });
      fireEvent.click(loginButton);

      // Verify NO auth token in localStorage
      expect(localStorage.getItem('authToken')).toBeNull();
    });

    it('should only store non-sensitive preferences in localStorage', () => {
      render(<SecureTokenStorage />);

      const usernameInput = screen.getByLabelText(/Username/i);
      const passwordInput = screen.getByLabelText(/Password/i);
      const loginButton = screen.getByText(/Login/i);

      fireEvent.change(usernameInput, { target: { value: 'testuser' } });
      fireEvent.change(passwordInput, { target: { value: 'password123' } });
      fireEvent.click(loginButton);

      // Verify only preferences are stored (no sensitive data)
      const storedPrefs = localStorage.getItem('userPreferences');
      expect(storedPrefs).toBeTruthy();

      const preferences = JSON.parse(storedPrefs!);
      expect(preferences).toHaveProperty('theme');
      expect(preferences).toHaveProperty('language');
      expect(preferences).not.toHaveProperty('token');
      expect(preferences).not.toHaveProperty('password');
    });

    it('should NOT display token in UI (security fix)', () => {
      render(<SecureTokenStorage />);

      const usernameInput = screen.getByLabelText(/Username/i);
      const passwordInput = screen.getByLabelText(/Password/i);
      const loginButton = screen.getByText(/Login/i);

      fireEvent.change(usernameInput, { target: { value: 'testuser' } });
      fireEvent.change(passwordInput, { target: { value: 'password123' } });
      fireEvent.click(loginButton);

      // Verify logged in content is displayed
      expect(screen.getByTestId('secure-logged-in-content')).toBeInTheDocument();

      // Verify token is NOT displayed in UI
      expect(screen.queryByTestId('displayed-token')).not.toBeInTheDocument();
    });

    it('should mention HTTPOnly cookies in UI', () => {
      render(<SecureTokenStorage />);

      const usernameInput = screen.getByLabelText(/Username/i);
      const passwordInput = screen.getByLabelText(/Password/i);
      const loginButton = screen.getByText(/Login/i);

      fireEvent.change(usernameInput, { target: { value: 'testuser' } });
      fireEvent.change(passwordInput, { target: { value: 'password123' } });
      fireEvent.click(loginButton);

      // Verify HTTPOnly cookie messaging
      expect(screen.getByText(/HTTPOnly cookie/i)).toBeInTheDocument();
    });
  });

  describe('Security Comparison', () => {
    it('demonstrates localStorage vulnerability vs secure cookie approach', () => {
      // Test vulnerable version
      const { unmount: unmountVulnerable } = render(<InsecureTokenStorage />);

      let usernameInput = screen.getByLabelText(/Username/i);
      let passwordInput = screen.getByLabelText(/Password/i);
      let loginButton = screen.getByText(/Login/i);

      fireEvent.change(usernameInput, { target: { value: 'testuser' } });
      fireEvent.change(passwordInput, { target: { value: 'password123' } });
      fireEvent.click(loginButton);

      // Verify vulnerable version stores token
      const vulnerableHasToken = localStorage.getItem('authToken') !== null;

      unmountVulnerable();
      localStorage.clear();

      // Test secure version
      render(<SecureTokenStorage />);

      usernameInput = screen.getByLabelText(/Username/i);
      passwordInput = screen.getByLabelText(/Password/i);
      loginButton = screen.getByText(/Login/i);

      fireEvent.change(usernameInput, { target: { value: 'testuser' } });
      fireEvent.change(passwordInput, { target: { value: 'password123' } });
      fireEvent.click(loginButton);

      // Verify secure version does NOT store token
      const secureHasToken = localStorage.getItem('authToken') !== null;

      // Assertions
      expect(vulnerableHasToken).toBe(true);
      expect(secureHasToken).toBe(false);
    });
  });
});
