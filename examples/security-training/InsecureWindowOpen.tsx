/**
 * ⚠️ INTENTIONALLY VULNERABLE CODE - FOR EDUCATIONAL USE ONLY ⚠️
 *
 * SECURITY WARNING: This component contains a MEDIUM severity security vulnerability
 * DO NOT use this code in production environments
 * This is for security training and isolated lab testing ONLY
 *
 * Vulnerability: Insecure use of target="_blank" and window.open()
 * Severity: MEDIUM
 * CWE-1022: Use of Web Link to Untrusted Target with window.opener Access
 * OWASP: A05:2021 – Security Misconfiguration
 */

import React, { useState } from 'react';

interface InsecureWindowOpenProps {
  /** Optional list of external links */
  externalLinks?: Array<{ url: string; title: string }>;
}

/**
 * VULNERABLE COMPONENT
 *
 * This component demonstrates the security risks of opening external links
 * without proper security attributes (rel="noopener noreferrer").
 *
 * VULNERABILITY EXPLANATION:
 * - When using target="_blank", the opened page gets access to window.opener
 * - The external page can manipulate the parent window via window.opener
 * - Can redirect parent page to phishing sites
 * - Can access window.opener.location
 * - Performance impact (opened page runs on same thread)
 *
 * REAL-WORLD IMPACT:
 * - Tabnabbing attacks (redirect parent to phishing page)
 * - User thinks they're still on legitimate site
 * - Can steal credentials through fake login pages
 * - Information disclosure
 * - Performance degradation
 *
 * ATTACK SCENARIO:
 * 1. User clicks link to external site
 * 2. External site uses window.opener.location = "https://evil-phishing-site.com"
 * 3. Original tab is redirected to phishing page
 * 4. User returns to original tab, sees fake login
 * 5. User enters credentials on phishing site
 */
export const InsecureWindowOpen: React.FC<InsecureWindowOpenProps> = ({
  externalLinks = [
    { url: 'https://example.com', title: 'Example Site' },
    { url: 'https://test.com', title: 'Test Site' },
  ],
}) => {
  const [customUrl, setCustomUrl] = useState('');

  // VULNERABILITY: window.open without noopener
  const handleWindowOpen = (url: string) => {
    // Opens window with access to window.opener
    window.open(url, '_blank');
  };

  const handleCustomUrlOpen = () => {
    if (customUrl) {
      // VULNERABILITY: No validation or security attributes
      window.open(customUrl, '_blank');
    }
  };

  return (
    <div style={{ padding: '20px', border: '2px solid red', borderRadius: '8px' }}>
      <div style={{ backgroundColor: '#fff3cd', padding: '10px', marginBottom: '20px' }}>
        <strong>⚠️ VULNERABLE VERSION - Insecure Window Open</strong>
        <p style={{ margin: '5px 0 0 0', fontSize: '14px' }}>
          Links opened without rel="noopener noreferrer" (Tabnabbing risk).
        </p>
      </div>

      <h3>External Links (Vulnerable)</h3>

      <div style={{ marginBottom: '20px' }}>
        <h4>Predefined Links:</h4>
        <ul>
          {externalLinks.map((link, index) => (
            <li key={index} style={{ marginBottom: '10px' }}>
              {/* VULNERABILITY: target="_blank" without rel="noopener noreferrer" */}
              <a
                href={link.url}
                target="_blank"
                style={{ color: '#0066cc', textDecoration: 'underline' }}
                data-testid={`vulnerable-link-${index}`}
              >
                {link.title}
              </a>
              <span style={{ marginLeft: '10px', fontSize: '12px', color: '#666' }}>
                (Vulnerable: No rel attribute)
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div style={{ marginBottom: '20px' }}>
        <h4>Open with window.open():</h4>
        {externalLinks.map((link, index) => (
          <button
            key={index}
            onClick={() => handleWindowOpen(link.url)}
            style={{ padding: '8px 16px', marginRight: '10px', marginBottom: '10px' }}
            data-testid={`vulnerable-button-${index}`}
          >
            Open {link.title}
          </button>
        ))}
      </div>

      <div style={{ marginBottom: '20px' }}>
        <h4>Custom URL:</h4>
        <input
          type="text"
          value={customUrl}
          onChange={(e) => setCustomUrl(e.target.value)}
          placeholder="Enter URL to open"
          style={{ width: '70%', padding: '8px', marginRight: '10px' }}
        />
        <button onClick={handleCustomUrlOpen} style={{ padding: '8px 16px' }}>
          Open
        </button>
      </div>

      <div style={{ marginTop: '20px', padding: '10px', backgroundColor: '#ffe6e6' }}>
        <h4 style={{ marginTop: 0 }}>Security Risk Explanation:</h4>
        <p style={{ fontSize: '14px' }}>
          When a link opens without <code>rel="noopener noreferrer"</code>, the opened
          page can access <code>window.opener</code> and potentially:
        </p>
        <ul style={{ fontSize: '14px', margin: '5px 0', paddingLeft: '20px' }}>
          <li>Redirect the parent page to a phishing site</li>
          <li>Access limited information about the parent window</li>
          <li>Run on the same process (performance impact)</li>
        </ul>
        <p style={{ fontSize: '14px', marginTop: '10px' }}>
          <strong>Tabnabbing Attack:</strong> User opens link, external site redirects
          parent tab to fake login page, user returns and enters credentials on fake page.
        </p>
      </div>
    </div>
  );
};

export default InsecureWindowOpen;
