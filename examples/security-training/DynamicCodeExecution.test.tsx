/**
 * Test suite for Dynamic Code Execution vulnerability examples
 *
 * These tests demonstrate how to verify eval() vulnerabilities
 * and validate secure expression evaluation.
 */

import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import { DynamicCodeExecution } from './DynamicCodeExecution';
import { SecureDynamicCodeExecution } from './SecureDynamicCodeExecution';

describe('Dynamic Code Execution Vulnerability Examples', () => {
  describe('DynamicCodeExecution (Vulnerable)', () => {
    it('should render the component', () => {
      render(<DynamicCodeExecution />);
      expect(screen.getByText(/Expression Calculator \(Vulnerable\)/i)).toBeInTheDocument();
    });

    it('should display vulnerable warning banner', () => {
      render(<DynamicCodeExecution />);
      expect(screen.getByText(/VULNERABLE VERSION/i)).toBeInTheDocument();
      expect(screen.getByText(/Dynamic Code Execution/i)).toBeInTheDocument();
    });

    it('should evaluate basic mathematical expressions', () => {
      render(<DynamicCodeExecution />);

      const input = screen.getByPlaceholderText(/e\.g\., 2 \+ 2/i);
      const button = screen.getByText(/Calculate/i);

      fireEvent.change(input, { target: { value: '2 + 2' } });
      fireEvent.click(button);

      expect(screen.getByTestId('result-display')).toHaveTextContent('Result: 4');
    });

    it('should execute arbitrary JavaScript code (vulnerability)', () => {
      render(<DynamicCodeExecution />);

      const input = screen.getByPlaceholderText(/e\.g\., 2 \+ 2/i);
      const button = screen.getByText(/Calculate/i);

      // Demonstrate arbitrary code execution (not actual malicious code)
      fireEvent.change(input, { target: { value: '(function() { return "executed"; })()' } });
      fireEvent.click(button);

      expect(screen.getByTestId('result-display')).toHaveTextContent('executed');
    });

    it('should have access to global scope (vulnerability)', () => {
      // Set a global variable for testing
      (window as any).testVariable = 'accessible';

      render(<DynamicCodeExecution />);

      const input = screen.getByPlaceholderText(/e\.g\., 2 \+ 2/i);
      const button = screen.getByText(/Calculate/i);

      // Access global variable through eval
      fireEvent.change(input, { target: { value: 'window.testVariable' } });
      fireEvent.click(button);

      expect(screen.getByTestId('result-display')).toHaveTextContent('accessible');

      // Cleanup
      delete (window as any).testVariable;
    });

    it('should display error for invalid expressions', () => {
      render(<DynamicCodeExecution />);

      const input = screen.getByPlaceholderText(/e\.g\., 2 \+ 2/i);
      const button = screen.getByText(/Calculate/i);

      fireEvent.change(input, { target: { value: 'invalid expression;;;' } });
      fireEvent.click(button);

      expect(screen.getByTestId('error-display')).toBeInTheDocument();
    });
  });

  describe('SecureDynamicCodeExecution', () => {
    it('should render the component', () => {
      render(<SecureDynamicCodeExecution />);
      expect(screen.getByText(/Expression Calculator \(Secure\)/i)).toBeInTheDocument();
    });

    it('should display secure version banner', () => {
      render(<SecureDynamicCodeExecution />);
      expect(screen.getByText(/SECURE VERSION/i)).toBeInTheDocument();
      expect(screen.getByText(/Safe Expression Evaluation/i)).toBeInTheDocument();
    });

    it('should evaluate basic mathematical expressions safely', () => {
      render(<SecureDynamicCodeExecution />);

      const input = screen.getByPlaceholderText(/e\.g\., 2 \+ 2/i);
      const button = screen.getByText(/Calculate/i);

      fireEvent.change(input, { target: { value: '2 + 2' } });
      fireEvent.click(button);

      expect(screen.getByTestId('secure-result-display')).toHaveTextContent('Result: 4');
    });

    it('should evaluate complex valid expressions', () => {
      render(<SecureDynamicCodeExecution />);

      const input = screen.getByPlaceholderText(/e\.g\., 2 \+ 2/i);
      const button = screen.getByText(/Calculate/i);

      fireEvent.change(input, { target: { value: '(10 + 5) * 2' } });
      fireEvent.click(button);

      expect(screen.getByTestId('secure-result-display')).toHaveTextContent('Result: 30');
    });

    it('should reject expressions with invalid characters (security fix)', () => {
      render(<SecureDynamicCodeExecution />);

      const input = screen.getByPlaceholderText(/e\.g\., 2 \+ 2/i);
      const button = screen.getByText(/Calculate/i);

      // Try to include non-mathematical characters
      fireEvent.change(input, { target: { value: 'alert("xss")' } });
      fireEvent.click(button);

      expect(screen.getByTestId('secure-error-display')).toBeInTheDocument();
      expect(screen.queryByTestId('secure-result-display')).not.toBeInTheDocument();
    });

    it('should reject expressions with function calls (security fix)', () => {
      render(<SecureDynamicCodeExecution />);

      const input = screen.getByPlaceholderText(/e\.g\., 2 \+ 2/i);
      const button = screen.getByText(/Calculate/i);

      // Try to execute a function
      fireEvent.change(input, { target: { value: 'eval("1+1")' } });
      fireEvent.click(button);

      expect(screen.getByTestId('secure-error-display')).toBeInTheDocument();
    });

    it('should reject expressions with unbalanced parentheses', () => {
      render(<SecureDynamicCodeExecution />);

      const input = screen.getByPlaceholderText(/e\.g\., 2 \+ 2/i);
      const button = screen.getByText(/Calculate/i);

      fireEvent.change(input, { target: { value: '(1 + 2' } });
      fireEvent.click(button);

      expect(screen.getByTestId('secure-error-display')).toHaveTextContent(/parentheses/i);
    });

    it('should reject expressions exceeding maximum length', () => {
      render(<SecureDynamicCodeExecution />);

      const input = screen.getByPlaceholderText(/e\.g\., 2 \+ 2/i);
      const button = screen.getByText(/Calculate/i);

      // Create a very long expression
      const longExpression = '1+'.repeat(100) + '1';
      fireEvent.change(input, { target: { value: longExpression } });
      fireEvent.click(button);

      expect(screen.getByTestId('secure-error-display')).toHaveTextContent(/length/i);
    });

    it('should NOT have access to global scope (security fix)', () => {
      // Set a global variable
      (window as any).testVariable = 'shouldNotBeAccessible';

      render(<SecureDynamicCodeExecution />);

      const input = screen.getByPlaceholderText(/e\.g\., 2 \+ 2/i);
      const button = screen.getByText(/Calculate/i);

      // Try to access global variable (should fail validation)
      fireEvent.change(input, { target: { value: 'window.testVariable' } });
      fireEvent.click(button);

      // Should show error due to invalid characters
      expect(screen.getByTestId('secure-error-display')).toBeInTheDocument();
      expect(screen.queryByText(/shouldNotBeAccessible/i)).not.toBeInTheDocument();

      // Cleanup
      delete (window as any).testVariable;
    });
  });

  describe('Security Comparison', () => {
    it('demonstrates eval vulnerability vs safe expression evaluation', () => {
      // Vulnerable version allows arbitrary code
      const { unmount: unmountVulnerable } = render(<DynamicCodeExecution />);

      let input = screen.getByPlaceholderText(/e\.g\., 2 \+ 2/i);
      let button = screen.getByText(/Calculate/i);

      // Arbitrary code execution in vulnerable version
      fireEvent.change(input, { target: { value: '"vulnerable"' } });
      fireEvent.click(button);

      const vulnerableExecuted = screen.queryByTestId('result-display')?.textContent?.includes('vulnerable');

      unmountVulnerable();

      // Secure version blocks arbitrary code
      render(<SecureDynamicCodeExecution />);

      input = screen.getByPlaceholderText(/e\.g\., 2 \+ 2/i);
      button = screen.getByText(/Calculate/i);

      // Same input should be rejected in secure version
      fireEvent.change(input, { target: { value: '"vulnerable"' } });
      fireEvent.click(button);

      const secureRejected = screen.queryByTestId('secure-error-display') !== null;

      // Assertions
      expect(vulnerableExecuted).toBe(true);
      expect(secureRejected).toBe(true);
    });

    it('both versions handle valid math expressions correctly', () => {
      const expression = '5 * (3 + 2)';
      const expectedResult = '25';

      // Vulnerable version
      const { unmount: unmountVulnerable } = render(<DynamicCodeExecution />);

      let input = screen.getByPlaceholderText(/e\.g\., 2 \+ 2/i);
      let button = screen.getByText(/Calculate/i);

      fireEvent.change(input, { target: { value: expression } });
      fireEvent.click(button);

      expect(screen.getByTestId('result-display')).toHaveTextContent(expectedResult);

      unmountVulnerable();

      // Secure version
      render(<SecureDynamicCodeExecution />);

      input = screen.getByPlaceholderText(/e\.g\., 2 \+ 2/i);
      button = screen.getByText(/Calculate/i);

      fireEvent.change(input, { target: { value: expression } });
      fireEvent.click(button);

      expect(screen.getByTestId('secure-result-display')).toHaveTextContent(expectedResult);
    });
  });
});
