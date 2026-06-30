/**
 * Security utilities for input sanitization and validation.
 */

/**
 * Sanitize user input to prevent XSS and injection attacks.
 * Removes or escapes potentially dangerous characters.
 */
export function sanitizeInput(input: string): string {
  if (!input) return "";

  return input
    // Remove null bytes
    .replace(/\0/g, "")
    // Trim whitespace
    .trim()
    // Escape HTML entities to prevent XSS
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#x27;")
    // Remove control characters except newlines and tabs
    .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, "");
}

/**
 * Validate that a string contains only allowed characters.
 */
export function isValidTextInput(input: string, maxLength = 2000): boolean {
  if (!input || input.length === 0) return false;
  if (input.length > maxLength) return false;
  // Allow Vietnamese characters, letters, numbers, basic punctuation, newlines
  return /^[\p{L}\p{N}\s.,!?;:'"()\-–—…À-ÿ]+$/u.test(input);
}

/**
 * Generate a hash for caching purposes (not cryptographic).
 * Uses a simple hash to avoid storing very long strings as cache keys.
 */
export function simpleHash(input: string): string {
  let hash = 0;
  for (let i = 0; i < input.length; i++) {
    const char = input.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }
  return Math.abs(hash).toString(36);
}
