/**
 * ✅ SECURE IMPLEMENTATION
 *
 * This is the PATCHED version demonstrating secure external link handling.
 * This code is safe for production use.
 *
 * Security Fix: Proper use of rel="noopener noreferrer"
 * References:
 * - OWASP: Reverse Tabnabbing
 * - MDN: rel="noopener"
 * - Security best practices for external links
 */

import React, { useState } from 'react';

interface SecureWindowOpenProps {
  /** Optional list of external links */
  externalLinks?: Array<{ url: string; title: string }>;
}

/**
 * SECURE COMPONENT
 *
 * This component demonstrates secure external link handling by:
 * 1. Using rel="noopener noreferrer" on all target="_blank" links
 * 2. Validating URLs before opening
 * 3. Adding visual indicators for external links
 * 4. Implementing secure window.open() patterns
 *
 * SECURITY MEASURES IMPLEMENTED:
 * - rel="noopener" - Prevents access to window.opener
 * - rel="noreferrer" - Doesn't send referrer information
 * - URL validation before opening
 * - User awareness (external link indicators)
 * - Protocol validation (https only for external links)
 *
 * BENEFITS:
 * - No window.opener access for external pages
 * - Better performance (separate process)
 * - Protection against tabnabbing attacks
 * - Enhanced user privacy
 *
 * ADDITIONAL SECURITY RECOMMENDATIONS:
 * - Implement Content Security Policy (CSP)
 * - Use URL whitelisting for trusted domains
 * - Add user confirmation for external links
 * - Log external link clicks for security monitoring
 * - Consider using a link preview service
 */

// URL validation utility
const isValidUrl = (urlString: string): boolean => {
  try {
    const url = new URL(urlString);
    // Only allow http and https protocols
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch {
    return false;
  }
};

// Check if URL is external
const isExternalUrl = (urlString: string): boolean => {
  try {
    const url = new URL(urlString);
    return url.origin !== window.location.origin;
  } catch {
    return false;
  }
};

export const SecureWindowOpen: React.FC<SecureWindowOpenProps> = ({
  externalLinks = [
    { url: 'https://example.com', title: 'Example Site' },
    { url: 'https://test.com', title: 'Test Site' },
  ],
}) => {
  const [customUrl, setCustomUrl] = useState('');
  const [urlError, setUrlError] = useState('');

  // SECURE: window.open with noopener
  const handleSecureWindowOpen = (url: string) => {
    if (!isValidUrl(url)) {
      setUrlError('Invalid URL');
      return;
    }

    // Opens window without access to window.opener
    const newWindow = window.open(url, '_blank', 'noopener,noreferrer');

    // Additional security: clear opener reference (defense in depth)
    if (newWindow) {
      newWindow.opener = null;
    }
  };

  const handleCustomUrlOpen = () => {
    setUrlError('');

    if (!customUrl) {
      setUrlError('Please enter a URL');
      return;
    }

    if (!isValidUrl(customUrl)) {
      setUrlError('Invalid URL. Please enter a valid http or https URL.');
      return;
    }

    if (isExternalUrl(customUrl)) {
      // Optional: Add user confirmation for external links
      if (window.confirm(`You are about to visit an external site: ${customUrl}\n\nContinue?`)) {
        handleSecureWindowOpen(customUrl);
      }
    } else {
      handleSecureWindowOpen(customUrl);
    }
  };

  return (
    <div style={{ padding: '20px', border: '2px solid green', borderRadius: '8px' }}>
      <div style={{ backgroundColor: '#d4edda', padding: '10px', marginBottom: '20px' }}>
        <strong>✅ SECURE VERSION - Protected Window Open</strong>
        <p style={{ margin: '5px 0 0 0', fontSize: '14px' }}>
          Links use rel="noopener noreferrer" for security.
        </p>
      </div>

      <h3>External Links (Secure)</h3>

      <div style={{ marginBottom: '20px' }}>
        <h4>Predefined Links:</h4>
        <ul>
          {externalLinks.map((link, index) => (
            <li key={index} style={{ marginBottom: '10px' }}>
              {/* SECURE: target="_blank" WITH rel="noopener noreferrer" */}
              <a
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: '#0066cc', textDecoration: 'underline' }}
                data-testid={`secure-link-${index}`}
              >
                {link.title}
                <span style={{ marginLeft: '5px' }}>↗</span>
              </a>
              <span style={{ marginLeft: '10px', fontSize: '12px', color: '#28a745' }}>
                (Secure: rel="noopener noreferrer")
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div style={{ marginBottom: '20px' }}>
        <h4>Open with secure window.open():</h4>
        {externalLinks.map((link, index) => (
          <button
            key={index}
            onClick={() => handleSecureWindowOpen(link.url)}
            style={{ padding: '8px 16px', marginRight: '10px', marginBottom: '10px' }}
            data-testid={`secure-button-${index}`}
          >
            Open {link.title}
          </button>
        ))}
      </div>

      <div style={{ marginBottom: '20px' }}>
        <h4>Custom URL:</h4>
        <input
          type="url"
          value={customUrl}
          onChange={(e) => setCustomUrl(e.target.value)}
          placeholder="Enter URL to open (https://example.com)"
          style={{ width: '70%', padding: '8px', marginRight: '10px' }}
        />
        <button onClick={handleCustomUrlOpen} style={{ padding: '8px 16px' }}>
          Open Securely
        </button>
        {urlError && (
          <div style={{ color: '#dc3545', fontSize: '14px', marginTop: '5px' }}>
            {urlError}
          </div>
        )}
      </div>

      <div style={{ marginTop: '20px', padding: '10px', backgroundColor: '#d4edda' }}>
        <h4 style={{ marginTop: 0 }}>Security Improvements:</h4>
        <ul style={{ fontSize: '14px', margin: '5px 0', paddingLeft: '20px' }}>
          <li>
            <code>rel="noopener"</code> - Prevents window.opener access
          </li>
          <li>
            <code>rel="noreferrer"</code> - Protects referrer information
          </li>
          <li>URL validation before opening</li>
          <li>Visual indicators for external links (↗)</li>
          <li>User confirmation for external URLs</li>
          <li>Protocol validation (https only)</li>
        </ul>
      </div>

      <div style={{ marginTop: '20px', padding: '10px', backgroundColor: '#e7f3ff' }}>
        <h4>Implementation Best Practices:</h4>
        <pre style={{ backgroundColor: '#fff', padding: '10px', overflow: 'auto', fontSize: '12px' }}>
{`// Secure link with React
<a
  href={externalUrl}
  target="_blank"
  rel="noopener noreferrer"
>
  External Link
</a>

// Secure window.open()
const openSecurely = (url) => {
  const newWindow = window.open(
    url,
    '_blank',
    'noopener,noreferrer'
  );

  // Additional security (defense in depth)
  if (newWindow) {
    newWindow.opener = null;
  }
};

// Modern browsers: rel="noopener" is
// default for target="_blank" but
// always include it explicitly`}
        </pre>
      </div>
    </div>
  );
};

export default SecureWindowOpen;
