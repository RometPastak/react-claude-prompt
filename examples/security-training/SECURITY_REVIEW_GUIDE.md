# Security Review Guide

This guide helps security reviewers, code auditors, and developers identify and verify security vulnerabilities in React applications.

## Purpose

This document provides actionable checklists and verification steps for reviewing the security examples in this training module and for conducting security reviews of real applications.

---

## 1. Cross-Site Scripting (XSS) Vulnerabilities

### Identification Checklist

- [ ] Search codebase for `dangerouslySetInnerHTML`
- [ ] Verify all uses of `dangerouslySetInnerHTML` have input sanitization
- [ ] Check if user input is rendered directly as HTML
- [ ] Look for dynamic HTML generation from user data
- [ ] Verify Content Security Policy (CSP) headers are configured

### Code Patterns to Search For

```bash
# Find all uses of dangerouslySetInnerHTML
grep -r "dangerouslySetInnerHTML" src/

# Find innerHTML usage
grep -r "\.innerHTML\s*=" src/

# Find potential string-to-HTML conversions
grep -r "createHTML\|fromHTML" src/
```

### Security Fix Verification

**Required Changes:**
- [ ] DOMPurify or similar sanitization library is installed and used
- [ ] Whitelist-based tag filtering is configured
- [ ] Event handler attributes are removed
- [ ] Script tags are stripped

**Test Verification:**
```javascript
// Test input that should be sanitized
const maliciousInput = '<img src=x onerror="alert(1)">';

// After sanitization, should NOT contain:
// - onerror attribute
// - script tags
// - javascript: URLs
```

### Unit Test Requirements

- [ ] Test with benign HTML (should preserve safe tags)
- [ ] Test with script tags (should be removed)
- [ ] Test with event handlers (should be stripped)
- [ ] Test with javascript: URLs (should be sanitized)
- [ ] Test with data: URLs (should be sanitized)

### ESLint Configuration

```json
{
  "rules": {
    "react/no-danger": "warn",
    "react/no-danger-with-children": "error"
  }
}
```

---

## 2. Insecure Token Storage

### Identification Checklist

- [ ] Search for authentication tokens in localStorage
- [ ] Search for sensitive data in sessionStorage
- [ ] Check if tokens are accessible via JavaScript
- [ ] Verify HTTPOnly cookie configuration
- [ ] Review token expiration policies

### Code Patterns to Search For

```bash
# Find localStorage usage
grep -r "localStorage\.setItem\|localStorage\.getItem" src/

# Find sessionStorage usage
grep -r "sessionStorage\.setItem\|sessionStorage\.getItem" src/

# Find token-related storage
grep -ri "token.*storage\|jwt.*storage\|auth.*storage" src/
```

### Security Fix Verification

**Required Changes:**
- [ ] Authentication tokens moved to HTTPOnly cookies
- [ ] Cookies have Secure flag (HTTPS only)
- [ ] Cookies have SameSite attribute (CSRF protection)
- [ ] localStorage only contains non-sensitive preferences
- [ ] Server-side session validation is implemented

**Server-Side Configuration Check:**
```javascript
// Express.js example
res.cookie('authToken', token, {
  httpOnly: true,    // ✓ Not accessible to JavaScript
  secure: true,      // ✓ HTTPS only
  sameSite: 'strict', // ✓ CSRF protection
  maxAge: 3600000    // ✓ 1 hour expiration
});
```

### Unit Test Requirements

- [ ] Test that no auth tokens are stored in localStorage
- [ ] Test that login stores only non-sensitive data
- [ ] Test that tokens are not exposed in component state
- [ ] Test that API calls include credentials: 'include'
- [ ] Test logout clears all sensitive client-side data

### Manual Verification Steps

1. Open browser DevTools
2. Navigate to Application/Storage tab
3. Check localStorage - should NOT contain tokens
4. Check Cookies - HTTPOnly flag should be set
5. Try `document.cookie` in console - should NOT show auth tokens

---

## 3. Dynamic Code Execution Vulnerabilities

### Identification Checklist

- [ ] Search for `eval()` usage
- [ ] Search for `Function()` constructor with user input
- [ ] Check for `setTimeout`/`setInterval` with string arguments
- [ ] Look for dynamic imports with user-controlled paths
- [ ] Verify all user input is validated before processing

### Code Patterns to Search For

```bash
# Find eval usage
grep -r "eval\s*(" src/

# Find Function constructor
grep -r "new Function\|Function(" src/

# Find setTimeout/setInterval with strings
grep -r "setTimeout\s*(\s*['\"]" src/
grep -r "setInterval\s*(\s*['\"]" src/
```

### Security Fix Verification

**Required Changes:**
- [ ] All `eval()` calls removed or replaced with safe alternatives
- [ ] Input validation with whitelist approach
- [ ] Use of safe expression evaluation libraries (mathjs, expr-eval)
- [ ] Limited scope for any dynamic evaluation
- [ ] Input length restrictions

**Safe Alternatives:**
```javascript
// Instead of eval(), use:
// - JSON.parse() for JSON data
// - mathjs for mathematical expressions
// - Proper parsing libraries for domain-specific languages
```

### Unit Test Requirements

- [ ] Test with valid mathematical expressions (should work)
- [ ] Test with function calls (should be rejected)
- [ ] Test with variable access attempts (should be rejected)
- [ ] Test with special characters (should be validated)
- [ ] Test with maximum length inputs (should be limited)
- [ ] Test that global scope is not accessible

### Static Analysis

```json
{
  "rules": {
    "no-eval": "error",
    "no-implied-eval": "error",
    "no-new-func": "error"
  }
}
```

---

## 4. Insecure Window Open (Tabnabbing)

### Identification Checklist

- [ ] Search for `target="_blank"` without `rel="noopener"`
- [ ] Search for `window.open()` calls
- [ ] Verify all external links have proper rel attributes
- [ ] Check for user-controlled URLs in link targets
- [ ] Verify URL validation before opening windows

### Code Patterns to Search For

```bash
# Find target="_blank" without rel
grep -r 'target="_blank"' src/ | grep -v 'rel='

# Find window.open calls
grep -r "window\.open" src/

# Find anchor tags with target
grep -r '<a[^>]*target=' src/
```

### Security Fix Verification

**Required Changes:**
- [ ] All `target="_blank"` links include `rel="noopener noreferrer"`
- [ ] `window.open()` calls include 'noopener,noreferrer' parameter
- [ ] `window.opener` is set to null (defense in depth)
- [ ] URL validation before opening external links
- [ ] User confirmation for external URLs

**Secure Implementation:**
```javascript
// Secure link
<a href={url} target="_blank" rel="noopener noreferrer">

// Secure window.open
const newWindow = window.open(url, '_blank', 'noopener,noreferrer');
if (newWindow) newWindow.opener = null;
```

### Unit Test Requirements

- [ ] Test that links have correct rel attribute
- [ ] Test that window.open includes noopener
- [ ] Test URL validation rejects invalid URLs
- [ ] Test URL validation rejects javascript: protocol
- [ ] Test that external links show visual indicators
- [ ] Test user confirmation for external URLs

### Manual Verification Steps

1. Inspect all external links in browser DevTools
2. Verify `rel="noopener noreferrer"` attribute
3. Check that links open in new tab
4. Verify parent window cannot be accessed from opened page
5. Test that invalid URLs are rejected

### ESLint Configuration

```json
{
  "rules": {
    "react/jsx-no-target-blank": ["error", {
      "enforceDynamicLinks": "always"
    }]
  }
}
```

---

## General Security Best Practices

### Content Security Policy (CSP)

Implement CSP headers to prevent XSS:

```http
Content-Security-Policy:
  default-src 'self';
  script-src 'self';
  style-src 'self' 'unsafe-inline';
  img-src 'self' data: https:;
  object-src 'none';
```

### Security Headers Checklist

- [ ] `Content-Security-Policy` configured
- [ ] `X-Content-Type-Options: nosniff`
- [ ] `X-Frame-Options: DENY` or `SAMEORIGIN`
- [ ] `Strict-Transport-Security` for HTTPS
- [ ] `Referrer-Policy: strict-origin-when-cross-origin`

### Input Validation Principles

1. **Whitelist over Blacklist**: Define what IS allowed, not what isn't
2. **Validate on Server-Side**: Client validation is for UX, not security
3. **Sanitize Output**: Clean data before rendering
4. **Encode Properly**: Use appropriate encoding for context
5. **Limit Input Length**: Prevent buffer overflow attacks

### Automated Security Testing

```bash
# Run ESLint with security rules
npm run lint

# Run tests including security test suites
npm test -- examples/security-training

# Use npm audit to check dependencies
npm audit

# Use Snyk for vulnerability scanning
npx snyk test
```

### Security Review Frequency

- [ ] Review before every major release
- [ ] Review when adding new features that handle user input
- [ ] Review after dependency updates
- [ ] Review quarterly as part of security maintenance
- [ ] Review after security incidents or vulnerability disclosures

---

## Additional Resources

### OWASP Resources
- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [OWASP Cheat Sheet Series](https://cheatsheetseries.owasp.org/)
- [OWASP Testing Guide](https://owasp.org/www-project-web-security-testing-guide/)

### React Security
- [React Security Best Practices](https://reactjs.org/docs/dom-elements.html#dangerouslysetinnerhtml)
- [React Security Considerations](https://reactjs.org/docs/introducing-jsx.html#jsx-prevents-injection-attacks)

### Security Tools
- [ESLint Security Plugin](https://github.com/nodesecurity/eslint-plugin-security)
- [Snyk](https://snyk.io/)
- [npm audit](https://docs.npmjs.com/cli/v8/commands/npm-audit)
- [DOMPurify](https://github.com/cure53/DOMPurify)

---

## Reporting Security Issues

If you discover a security vulnerability:

1. **DO NOT** open a public GitHub issue
2. **DO** report privately to the security team
3. **DO** provide detailed reproduction steps
4. **DO** allow reasonable time for remediation
5. **DO** follow responsible disclosure practices

---

**Remember:** Security is an ongoing process, not a one-time check. Regular reviews and continuous vigilance are essential for maintaining secure applications.
