/**
 * ✅ SECURE IMPLEMENTATION
 *
 * This is the PATCHED version demonstrating secure HTML rendering practices.
 * This code is safe for production use.
 *
 * Security Fix: Proper input sanitization and safe rendering
 * References:
 * - OWASP XSS Prevention Cheat Sheet
 * - React Security Best Practices
 * - DOMPurify for HTML sanitization
 */

import React, { useState } from 'react';
import DOMPurify from 'dompurify';

interface XSSSecureComponentProps {
  /** Initial user comment to display */
  initialComment?: string;
}

/**
 * SECURE COMPONENT
 *
 * This component demonstrates secure HTML rendering by:
 * 1. Using DOMPurify to sanitize user input
 * 2. Configuring strict sanitization rules
 * 3. Preventing execution of malicious scripts
 *
 * SECURITY MEASURES IMPLEMENTED:
 * - Input sanitization using DOMPurify
 * - Whitelist-based HTML filtering
 * - Script tag removal
 * - Event handler attribute removal
 * - Safe rendering of user content
 *
 * ADDITIONAL RECOMMENDATIONS:
 * - Implement Content Security Policy (CSP) headers
 * - Use HTTPOnly cookies for sensitive data
 * - Validate input on server-side as well
 * - Consider using plain text rendering when HTML is not needed
 */
export const XSSSecureComponent: React.FC<XSSSecureComponentProps> = ({
  initialComment = '',
}) => {
  const [userComment, setUserComment] = useState(initialComment);
  const [displayedComment, setDisplayedComment] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // SECURITY FIX: Sanitize HTML before rendering
    // DOMPurify removes malicious scripts and unsafe HTML
    const sanitizedComment = DOMPurify.sanitize(userComment, {
      ALLOWED_TAGS: ['b', 'i', 'em', 'strong', 'p', 'br'], // Whitelist safe tags
      ALLOWED_ATTR: [], // No attributes allowed
      KEEP_CONTENT: true, // Keep text content even if tags are removed
    });

    setDisplayedComment(sanitizedComment);
  };

  return (
    <div style={{ padding: '20px', border: '2px solid green', borderRadius: '8px' }}>
      <div style={{ backgroundColor: '#d4edda', padding: '10px', marginBottom: '20px' }}>
        <strong>✅ SECURE VERSION - XSS Protected</strong>
        <p style={{ margin: '5px 0 0 0', fontSize: '14px' }}>
          This component uses DOMPurify to sanitize user input before rendering.
        </p>
      </div>

      <h3>User Comments (Secure)</h3>

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '10px' }}>
          <label htmlFor="comment-secure">
            Enter a comment (HTML is sanitized):
          </label>
          <textarea
            id="comment-secure"
            value={userComment}
            onChange={(e) => setUserComment(e.target.value)}
            style={{
              width: '100%',
              minHeight: '80px',
              padding: '8px',
              marginTop: '5px',
            }}
            placeholder="Enter your comment..."
          />
        </div>
        <button type="submit" style={{ padding: '8px 16px' }}>
          Post Comment
        </button>
      </form>

      {displayedComment && (
        <div style={{ marginTop: '20px', padding: '10px', backgroundColor: '#f8f9fa' }}>
          <h4>Posted Comment:</h4>
          {/* SECURE: Sanitized HTML rendering */}
          <div
            dangerouslySetInnerHTML={{ __html: displayedComment }}
            data-testid="secure-comment-display"
          />
        </div>
      )}

      <div style={{ marginTop: '20px', padding: '10px', backgroundColor: '#e7f3ff' }}>
        <h4>Alternative: Plain Text Rendering</h4>
        <p style={{ fontSize: '14px' }}>
          If HTML formatting is not needed, render as plain text:
        </p>
        {/* SAFEST OPTION: Plain text rendering (no HTML interpretation) */}
        {displayedComment && (
          <div
            style={{ padding: '10px', backgroundColor: '#fff' }}
            data-testid="plain-text-display"
          >
            {userComment}
          </div>
        )}
      </div>
    </div>
  );
};

export default XSSSecureComponent;
