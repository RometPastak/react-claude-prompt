/**
 * ⚠️ INTENTIONALLY VULNERABLE CODE - FOR EDUCATIONAL USE ONLY ⚠️
 *
 * SECURITY WARNING: This component contains a CRITICAL security vulnerability
 * DO NOT use this code in production environments
 * This is for security training and isolated lab testing ONLY
 *
 * Vulnerability: Dynamic Code Execution via eval()
 * Severity: CRITICAL
 * CWE-95: Improper Neutralization of Directives in Dynamically Evaluated Code
 * OWASP: A03:2021 – Injection
 */

import React, { useState } from 'react';

interface DynamicCodeExecutionProps {
  /** Optional initial expression */
  initialExpression?: string;
}

/**
 * VULNERABLE COMPONENT
 *
 * This component demonstrates a critical vulnerability by using eval()
 * to execute user-provided code dynamically.
 *
 * VULNERABILITY EXPLANATION:
 * - eval() executes any JavaScript code as a string
 * - User can execute arbitrary code with full application privileges
 * - No sandboxing or restrictions on code execution
 * - Can access and modify global scope
 * - Can make network requests, steal data, manipulate DOM
 *
 * REAL-WORLD IMPACT:
 * - Complete application compromise
 * - Data exfiltration (steal all application data)
 * - Token/credential theft
 * - Remote code execution
 * - Persistent backdoors
 * - Account takeover
 * - Malicious actions on behalf of user
 */
export const DynamicCodeExecution: React.FC<DynamicCodeExecutionProps> = ({
  initialExpression = '',
}) => {
  const [expression, setExpression] = useState(initialExpression);
  const [result, setResult] = useState<string>('');
  const [error, setError] = useState<string>('');

  const handleCalculate = () => {
    setError('');
    setResult('');

    try {
      // CRITICAL VULNERABILITY: Using eval() with user input
      // This allows execution of arbitrary JavaScript code
      // eslint-disable-next-line no-eval
      const calculatedResult = eval(expression);

      setResult(String(calculatedResult));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Calculation error');
    }
  };

  return (
    <div style={{ padding: '20px', border: '2px solid red', borderRadius: '8px' }}>
      <div style={{ backgroundColor: '#fff3cd', padding: '10px', marginBottom: '20px' }}>
        <strong>⚠️ VULNERABLE VERSION - Dynamic Code Execution</strong>
        <p style={{ margin: '5px 0 0 0', fontSize: '14px' }}>
          This component uses eval() which allows arbitrary code execution (CRITICAL RISK).
        </p>
      </div>

      <h3>Expression Calculator (Vulnerable)</h3>

      <div style={{ marginBottom: '10px' }}>
        <label htmlFor="expression">
          Enter a mathematical expression:
        </label>
        <input
          id="expression"
          type="text"
          value={expression}
          onChange={(e) => setExpression(e.target.value)}
          style={{ width: '100%', padding: '8px', marginTop: '5px' }}
          placeholder="e.g., 2 + 2"
        />
      </div>

      <button
        onClick={handleCalculate}
        style={{ padding: '8px 16px', marginBottom: '10px' }}
      >
        Calculate
      </button>

      {result && (
        <div
          style={{ padding: '10px', backgroundColor: '#d4edda', marginTop: '10px' }}
          data-testid="result-display"
        >
          <strong>Result:</strong> {result}
        </div>
      )}

      {error && (
        <div
          style={{ padding: '10px', backgroundColor: '#f8d7da', marginTop: '10px' }}
          data-testid="error-display"
        >
          <strong>Error:</strong> {error}
        </div>
      )}

      <div style={{ marginTop: '20px', padding: '10px', backgroundColor: '#ffe6e6' }}>
        <h4 style={{ marginTop: 0 }}>Security Risk Demonstration:</h4>
        <p style={{ fontSize: '14px', marginBottom: '10px' }}>
          This vulnerable implementation allows arbitrary code execution.
          <br />
          <strong>DO NOT try these in production environments!</strong>
        </p>
        <div style={{ backgroundColor: '#fff', padding: '10px', fontSize: '12px' }}>
          <p style={{ margin: '5px 0' }}>
            <strong>Understanding the risk:</strong>
          </p>
          <ul style={{ margin: '5px 0', paddingLeft: '20px' }}>
            <li>User can execute any JavaScript code</li>
            <li>Can access all variables in scope</li>
            <li>Can modify application state</li>
            <li>Can make network requests</li>
            <li>Can steal sensitive data</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default DynamicCodeExecution;
