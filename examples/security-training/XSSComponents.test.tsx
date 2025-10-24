/**
 * Test suite for XSS vulnerability examples
 *
 * These tests demonstrate how to verify security vulnerabilities
 * and validate that security fixes work correctly.
 */

import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import { XSSVulnerableComponent } from './XSSVulnerableComponent';
import { XSSSecureComponent } from './XSSSecureComponent';

describe('XSS Vulnerability Examples', () => {
  describe('XSSVulnerableComponent', () => {
    it('should render the component', () => {
      render(<XSSVulnerableComponent />);
      expect(screen.getByText(/User Comments \(Vulnerable\)/i)).toBeInTheDocument();
    });

    it('should display vulnerable warning banner', () => {
      render(<XSSVulnerableComponent />);
      expect(screen.getByText(/VULNERABLE VERSION/i)).toBeInTheDocument();
    });

    it('should render user input as HTML (demonstrating vulnerability)', () => {
      render(<XSSVulnerableComponent />);

      const textarea = screen.getByPlaceholderText(/Enter your comment/i);
      const submitButton = screen.getByText(/Post Comment/i);

      // Enter HTML content
      fireEvent.change(textarea, { target: { value: '<strong>Bold Text</strong>' } });
      fireEvent.click(submitButton);

      // Verify HTML is rendered (vulnerability)
      const displayedComment = screen.getByTestId('vulnerable-comment-display');
      expect(displayedComment.innerHTML).toContain('<strong>Bold Text</strong>');
    });

    it('should render potentially malicious HTML without sanitization', () => {
      render(<XSSVulnerableComponent />);

      const textarea = screen.getByPlaceholderText(/Enter your comment/i);
      const submitButton = screen.getByText(/Post Comment/i);

      // Enter potentially malicious HTML (note: actual script won't execute in test environment)
      const maliciousInput = '<img src="x" onerror="alert(1)">';
      fireEvent.change(textarea, { target: { value: maliciousInput } });
      fireEvent.click(submitButton);

      // Verify malicious HTML is present in DOM (demonstrates vulnerability)
      const displayedComment = screen.getByTestId('vulnerable-comment-display');
      expect(displayedComment.innerHTML).toContain('onerror');
    });
  });

  describe('XSSSecureComponent', () => {
    it('should render the component', () => {
      render(<XSSSecureComponent />);
      expect(screen.getByText(/User Comments \(Secure\)/i)).toBeInTheDocument();
    });

    it('should display secure version banner', () => {
      render(<XSSSecureComponent />);
      expect(screen.getByText(/SECURE VERSION/i)).toBeInTheDocument();
    });

    it('should sanitize HTML before rendering (security fix)', () => {
      render(<XSSSecureComponent />);

      const textarea = screen.getByPlaceholderText(/Enter your comment/i);
      const submitButton = screen.getByText(/Post Comment/i);

      // Enter allowed HTML
      fireEvent.change(textarea, { target: { value: '<strong>Bold Text</strong>' } });
      fireEvent.click(submitButton);

      // Verify allowed tags are preserved
      const displayedComment = screen.getByTestId('secure-comment-display');
      expect(displayedComment.innerHTML).toContain('Bold Text');
    });

    it('should strip malicious HTML attributes (security fix)', () => {
      render(<XSSSecureComponent />);

      const textarea = screen.getByPlaceholderText(/Enter your comment/i);
      const submitButton = screen.getByText(/Post Comment/i);

      // Enter malicious HTML with event handlers
      const maliciousInput = '<img src="x" onerror="alert(1)">';
      fireEvent.change(textarea, { target: { value: maliciousInput } });
      fireEvent.click(submitButton);

      // Verify malicious attributes are removed by DOMPurify
      const displayedComment = screen.getByTestId('secure-comment-display');
      expect(displayedComment.innerHTML).not.toContain('onerror');
    });

    it('should display plain text alternative', () => {
      render(<XSSSecureComponent />);

      const textarea = screen.getByPlaceholderText(/Enter your comment/i);
      const submitButton = screen.getByText(/Post Comment/i);

      // Enter HTML content
      fireEvent.change(textarea, { target: { value: '<script>alert(1)</script>Test' } });
      fireEvent.click(submitButton);

      // Verify plain text version shows the original input
      const plainTextDisplay = screen.getByTestId('plain-text-display');
      expect(plainTextDisplay).toBeInTheDocument();
    });

    it('should remove script tags completely (security fix)', () => {
      render(<XSSSecureComponent />);

      const textarea = screen.getByPlaceholderText(/Enter your comment/i);
      const submitButton = screen.getByText(/Post Comment/i);

      // Enter script tags
      const scriptInput = '<script>alert("XSS")</script>Safe content';
      fireEvent.change(textarea, { target: { value: scriptInput } });
      fireEvent.click(submitButton);

      // Verify script tags are removed
      const displayedComment = screen.getByTestId('secure-comment-display');
      expect(displayedComment.innerHTML).not.toContain('<script>');
      expect(displayedComment.innerHTML).not.toContain('alert');
    });
  });

  describe('Security Comparison', () => {
    it('demonstrates difference between vulnerable and secure implementations', () => {
      const maliciousInput = '<img src=x onerror="alert(1)">';

      // Vulnerable version
      const { unmount: unmountVulnerable } = render(<XSSVulnerableComponent />);
      const vulnerableTextarea = screen.getByPlaceholderText(/Enter your comment/i);
      const vulnerableButton = screen.getByText(/Post Comment/i);
      fireEvent.change(vulnerableTextarea, { target: { value: maliciousInput } });
      fireEvent.click(vulnerableButton);

      const vulnerableDisplay = screen.getByTestId('vulnerable-comment-display');
      const vulnerableHTML = vulnerableDisplay.innerHTML;

      unmountVulnerable();

      // Secure version
      render(<XSSSecureComponent />);
      const secureTextarea = screen.getByPlaceholderText(/Enter your comment/i);
      const secureButton = screen.getByText(/Post Comment/i);
      fireEvent.change(secureTextarea, { target: { value: maliciousInput } });
      fireEvent.click(secureButton);

      const secureDisplay = screen.getByTestId('secure-comment-display');
      const secureHTML = secureDisplay.innerHTML;

      // Verify vulnerable version contains malicious code
      expect(vulnerableHTML).toContain('onerror');

      // Verify secure version sanitizes malicious code
      expect(secureHTML).not.toContain('onerror');
    });
  });
});
