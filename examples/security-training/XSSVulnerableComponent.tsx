/**
 * ⚠️ INTENTIONALLY VULNERABLE CODE - FOR EDUCATIONAL USE ONLY ⚠️
 *
 * SECURITY WARNING: This component contains a CRITICAL XSS vulnerability
 * DO NOT use this code in production environments
 * This is for security training and isolated lab testing ONLY
 *
 * Vulnerability: Cross-Site Scripting (XSS) via dangerouslySetInnerHTML
 * Severity: HIGH
 * CWE-79: Improper Neutralization of Input During Web Page Generation
 * OWASP: A03:2021 – Injection
 */

import React, { useState } from 'react';

interface XSSVulnerableComponentProps {
  /** Initial user comment to display */
  initialComment?: string;
}

/**
 * VULNERABLE COMPONENT
 *
 * This component demonstrates an XSS vulnerability by directly rendering
 * user-provided HTML content without sanitization using dangerouslySetInnerHTML.
 *
 * VULNERABILITY EXPLANATION:
 * - User input is rendered directly as HTML without sanitization
 * - Attackers can inject malicious scripts that execute in victim's browser
 * - Can lead to session hijacking, credential theft, defacement, and more
 *
 * REAL-WORLD IMPACT:
 * - Attacker steals authentication tokens/cookies
 * - Attacker performs actions on behalf of the victim
 * - Attacker can redirect users to malicious sites
 * - Can compromise entire application security
 */
export const XSSVulnerableComponent: React.FC<XSSVulnerableComponentProps> = ({
  initialComment = '',
}) => {
  const [userComment, setUserComment] = useState(initialComment);
  const [displayedComment, setDisplayedComment] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // VULNERABILITY: No sanitization before rendering HTML
    setDisplayedComment(userComment);
  };

  return (
    <div style={{ padding: '20px', border: '2px solid red', borderRadius: '8px' }}>
      <div style={{ backgroundColor: '#fff3cd', padding: '10px', marginBottom: '20px' }}>
        <strong>⚠️ VULNERABLE VERSION - XSS Risk</strong>
        <p style={{ margin: '5px 0 0 0', fontSize: '14px' }}>
          This component is intentionally vulnerable for educational purposes only.
        </p>
      </div>

      <h3>User Comments (Vulnerable)</h3>

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '10px' }}>
          <label htmlFor="comment">
            Enter a comment (try entering HTML):
          </label>
          <textarea
            id="comment"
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
          {/* CRITICAL VULNERABILITY: Direct HTML rendering without sanitization */}
          <div
            dangerouslySetInnerHTML={{ __html: displayedComment }}
            data-testid="vulnerable-comment-display"
          />
        </div>
      )}
    </div>
  );
};

export default XSSVulnerableComponent;
