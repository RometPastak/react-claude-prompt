/**
 * Security Training Examples
 *
 * WARNING: This module exports intentionally vulnerable components
 * for educational and security training purposes ONLY.
 *
 * DO NOT use these components in production code.
 * DO NOT deploy these components to production environments.
 * USE ONLY in isolated development/training environments.
 */

// XSS (Cross-Site Scripting) Examples
export { XSSVulnerableComponent } from './XSSVulnerableComponent';
export { XSSSecureComponent } from './XSSSecureComponent';

// Insecure Token Storage Examples
export { InsecureTokenStorage } from './InsecureTokenStorage';
export { SecureTokenStorage } from './SecureTokenStorage';

// Dynamic Code Execution Examples
export { DynamicCodeExecution } from './DynamicCodeExecution';
export { SecureDynamicCodeExecution } from './SecureDynamicCodeExecution';

// Insecure Window Open Examples
export { InsecureWindowOpen } from './InsecureWindowOpen';
export { SecureWindowOpen } from './SecureWindowOpen';

/**
 * Security Training Component Pairs
 *
 * Each pair consists of a vulnerable and secure implementation
 * demonstrating a specific security vulnerability pattern.
 */
export const SECURITY_TRAINING_EXAMPLES = {
  xss: {
    vulnerable: 'XSSVulnerableComponent',
    secure: 'XSSSecureComponent',
    severity: 'HIGH',
    description: 'Cross-Site Scripting via dangerouslySetInnerHTML',
  },
  tokenStorage: {
    vulnerable: 'InsecureTokenStorage',
    secure: 'SecureTokenStorage',
    severity: 'HIGH',
    description: 'Insecure storage of authentication tokens in localStorage',
  },
  dynamicCodeExecution: {
    vulnerable: 'DynamicCodeExecution',
    secure: 'SecureDynamicCodeExecution',
    severity: 'CRITICAL',
    description: 'Dynamic code execution via eval()',
  },
  windowOpen: {
    vulnerable: 'InsecureWindowOpen',
    secure: 'SecureWindowOpen',
    severity: 'MEDIUM',
    description: 'Tabnabbing via missing rel="noopener noreferrer"',
  },
} as const;
