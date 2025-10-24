/**
 * Test suite for Window Open vulnerability examples
 *
 * These tests demonstrate how to verify proper external link security
 * and validate rel="noopener noreferrer" implementation.
 */

import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import { InsecureWindowOpen } from './InsecureWindowOpen';
import { SecureWindowOpen } from './SecureWindowOpen';

// Mock window.open to prevent actual window opening during tests
const mockWindowOpen = jest.fn();
const originalWindowOpen = window.open;

describe('Window Open Vulnerability Examples', () => {
  beforeEach(() => {
    window.open = mockWindowOpen;
    mockWindowOpen.mockClear();
  });

  afterEach(() => {
    window.open = originalWindowOpen;
  });

  describe('InsecureWindowOpen (Vulnerable)', () => {
    it('should render the component', () => {
      render(<InsecureWindowOpen />);
      expect(screen.getByText(/External Links \(Vulnerable\)/i)).toBeInTheDocument();
    });

    it('should display vulnerable warning banner', () => {
      render(<InsecureWindowOpen />);
      expect(screen.getByText(/VULNERABLE VERSION/i)).toBeInTheDocument();
      expect(screen.getByText(/Insecure Window Open/i)).toBeInTheDocument();
    });

    it('should render links without rel attribute (vulnerability)', () => {
      render(<InsecureWindowOpen />);

      const links = screen.getAllByRole('link');

      links.forEach((link) => {
        // Verify links have target="_blank"
        expect(link).toHaveAttribute('target', '_blank');

        // Verify links are missing rel attribute (vulnerability)
        expect(link).not.toHaveAttribute('rel');
      });
    });

    it('should display vulnerability warning for each link', () => {
      render(<InsecureWindowOpen />);

      const warnings = screen.getAllByText(/No rel attribute/i);
      expect(warnings.length).toBeGreaterThan(0);
    });

    it('should call window.open without noopener when button clicked (vulnerability)', () => {
      render(<InsecureWindowOpen />);

      const button = screen.getByTestId('vulnerable-button-0');
      fireEvent.click(button);

      // Verify window.open was called
      expect(mockWindowOpen).toHaveBeenCalledTimes(1);
      expect(mockWindowOpen).toHaveBeenCalledWith(
        expect.any(String),
        '_blank'
      );

      // Verify it was NOT called with noopener
      const callArgs = mockWindowOpen.mock.calls[0];
      expect(callArgs[2]).toBeUndefined(); // No third parameter
    });

    it('should accept and open custom URLs without validation (vulnerability)', () => {
      render(<InsecureWindowOpen />);

      const input = screen.getByPlaceholderText(/Enter URL to open/i);
      const button = screen.getByText(/Open$/);

      // Enter any URL (no validation)
      fireEvent.change(input, { target: { value: 'javascript:alert(1)' } });
      fireEvent.click(button);

      // Vulnerable version should attempt to open it
      expect(mockWindowOpen).toHaveBeenCalledTimes(1);
    });

    it('should display tabnabbing risk explanation', () => {
      render(<InsecureWindowOpen />);

      expect(screen.getByText(/Tabnabbing Attack/i)).toBeInTheDocument();
      expect(screen.getByText(/window\.opener/i)).toBeInTheDocument();
    });
  });

  describe('SecureWindowOpen', () => {
    it('should render the component', () => {
      render(<SecureWindowOpen />);
      expect(screen.getByText(/External Links \(Secure\)/i)).toBeInTheDocument();
    });

    it('should display secure version banner', () => {
      render(<SecureWindowOpen />);
      expect(screen.getByText(/SECURE VERSION/i)).toBeInTheDocument();
      expect(screen.getByText(/Protected Window Open/i)).toBeInTheDocument();
    });

    it('should render links with rel="noopener noreferrer" (security fix)', () => {
      render(<SecureWindowOpen />);

      const links = screen.getAllByRole('link');

      links.forEach((link) => {
        // Verify links have target="_blank"
        expect(link).toHaveAttribute('target', '_blank');

        // Verify links have proper rel attribute (security fix)
        expect(link).toHaveAttribute('rel', 'noopener noreferrer');
      });
    });

    it('should display security confirmation for each link', () => {
      render(<SecureWindowOpen />);

      const confirmations = screen.getAllByText(/rel="noopener noreferrer"/i);
      expect(confirmations.length).toBeGreaterThan(0);
    });

    it('should display external link indicators', () => {
      render(<SecureWindowOpen />);

      // Check for external link arrow indicators
      const links = screen.getAllByRole('link');
      links.forEach((link) => {
        expect(link.textContent).toContain('↗');
      });
    });

    it('should call window.open with noopener when button clicked (security fix)', () => {
      // Mock window.open to return a fake window object
      const mockNewWindow = { opener: 'initial' };
      mockWindowOpen.mockReturnValue(mockNewWindow as any);

      render(<SecureWindowOpen />);

      const button = screen.getByTestId('secure-button-0');
      fireEvent.click(button);

      // Verify window.open was called with noopener parameter
      expect(mockWindowOpen).toHaveBeenCalledTimes(1);
      expect(mockWindowOpen).toHaveBeenCalledWith(
        expect.any(String),
        '_blank',
        'noopener,noreferrer'
      );

      // Verify opener is set to null (defense in depth)
      expect(mockNewWindow.opener).toBeNull();
    });

    it('should validate URLs before opening (security fix)', () => {
      render(<SecureWindowOpen />);

      const input = screen.getByPlaceholderText(/Enter URL/i);
      const button = screen.getByText(/Open Securely/i);

      // Try invalid URL
      fireEvent.change(input, { target: { value: 'invalid-url' } });
      fireEvent.click(button);

      // Should show error and NOT call window.open
      expect(screen.getByText(/Invalid URL/i)).toBeInTheDocument();
      expect(mockWindowOpen).not.toHaveBeenCalled();
    });

    it('should reject javascript: protocol URLs (security fix)', () => {
      render(<SecureWindowOpen />);

      const input = screen.getByPlaceholderText(/Enter URL/i);
      const button = screen.getByText(/Open Securely/i);

      // Try javascript: URL
      fireEvent.change(input, { target: { value: 'javascript:alert(1)' } });
      fireEvent.click(button);

      // Should show error and NOT call window.open
      expect(screen.getByText(/Invalid URL/i)).toBeInTheDocument();
      expect(mockWindowOpen).not.toHaveBeenCalled();
    });

    it('should show confirmation for external URLs', () => {
      // Mock window.confirm
      const mockConfirm = jest.spyOn(window, 'confirm').mockReturnValue(false);

      render(<SecureWindowOpen />);

      const input = screen.getByPlaceholderText(/Enter URL/i);
      const button = screen.getByText(/Open Securely/i);

      // Enter external URL
      fireEvent.change(input, { target: { value: 'https://example.com' } });
      fireEvent.click(button);

      // Should show confirmation dialog
      expect(mockConfirm).toHaveBeenCalled();
      expect(mockConfirm).toHaveBeenCalledWith(
        expect.stringContaining('external site')
      );

      mockConfirm.mockRestore();
    });

    it('should only open URL if user confirms', () => {
      const mockConfirm = jest.spyOn(window, 'confirm').mockReturnValue(true);
      mockWindowOpen.mockReturnValue({ opener: null } as any);

      render(<SecureWindowOpen />);

      const input = screen.getByPlaceholderText(/Enter URL/i);
      const button = screen.getByText(/Open Securely/i);

      // User confirms
      fireEvent.change(input, { target: { value: 'https://example.com' } });
      fireEvent.click(button);

      expect(mockConfirm).toHaveBeenCalled();
      expect(mockWindowOpen).toHaveBeenCalled();

      mockConfirm.mockRestore();
    });

    it('should NOT open URL if user cancels confirmation', () => {
      const mockConfirm = jest.spyOn(window, 'confirm').mockReturnValue(false);

      render(<SecureWindowOpen />);

      const input = screen.getByPlaceholderText(/Enter URL/i);
      const button = screen.getByText(/Open Securely/i);

      // User cancels
      fireEvent.change(input, { target: { value: 'https://example.com' } });
      fireEvent.click(button);

      expect(mockConfirm).toHaveBeenCalled();
      expect(mockWindowOpen).not.toHaveBeenCalled();

      mockConfirm.mockRestore();
    });

    it('should accept valid https URLs', () => {
      const mockConfirm = jest.spyOn(window, 'confirm').mockReturnValue(true);
      mockWindowOpen.mockReturnValue({ opener: null } as any);

      render(<SecureWindowOpen />);

      const input = screen.getByPlaceholderText(/Enter URL/i);
      const button = screen.getByText(/Open Securely/i);

      fireEvent.change(input, { target: { value: 'https://secure-site.com' } });
      fireEvent.click(button);

      expect(mockWindowOpen).toHaveBeenCalledWith(
        'https://secure-site.com',
        '_blank',
        'noopener,noreferrer'
      );

      mockConfirm.mockRestore();
    });
  });

  describe('Security Comparison', () => {
    it('demonstrates vulnerable vs secure link attributes', () => {
      // Vulnerable version
      const { unmount: unmountVulnerable } = render(<InsecureWindowOpen />);

      const vulnerableLinks = screen.getAllByTestId(/vulnerable-link-/);
      const vulnerableHasRel = vulnerableLinks.every((link) =>
        link.hasAttribute('rel')
      );

      unmountVulnerable();

      // Secure version
      render(<SecureWindowOpen />);

      const secureLinks = screen.getAllByTestId(/secure-link-/);
      const secureHasRel = secureLinks.every((link) => {
        const rel = link.getAttribute('rel');
        return rel === 'noopener noreferrer';
      });

      // Assertions
      expect(vulnerableHasRel).toBe(false);
      expect(secureHasRel).toBe(true);
    });

    it('demonstrates vulnerable vs secure window.open calls', () => {
      mockWindowOpen.mockReturnValue({ opener: null } as any);

      // Vulnerable version
      const { unmount: unmountVulnerable } = render(<InsecureWindowOpen />);

      const vulnerableButton = screen.getByTestId('vulnerable-button-0');
      fireEvent.click(vulnerableButton);

      const vulnerableCall = mockWindowOpen.mock.calls[0];

      unmountVulnerable();
      mockWindowOpen.mockClear();

      // Secure version
      render(<SecureWindowOpen />);

      const secureButton = screen.getByTestId('secure-button-0');
      fireEvent.click(secureButton);

      const secureCall = mockWindowOpen.mock.calls[0];

      // Vulnerable call has no third parameter (no noopener)
      expect(vulnerableCall[2]).toBeUndefined();

      // Secure call includes noopener,noreferrer
      expect(secureCall[2]).toBe('noopener,noreferrer');
    });
  });
});
