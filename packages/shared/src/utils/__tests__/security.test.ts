/**
 * Security Utilities Tests
 */

import {
  sanitizeInput,
  sanitizeNumber,
  encodeQueryParam,
  isValidJwtFormat,
} from '../security';

describe('Security Utilities', () => {
  describe('sanitizeInput', () => {
    it('should remove angle brackets', () => {
      expect(sanitizeInput('<script>alert("xss")</script>')).toBe(
        'scriptalert("xss")/script'
      );
    });

    it('should remove javascript: protocol', () => {
      expect(sanitizeInput('javascript:alert("xss")')).toBe('alert("xss")');
    });

    it('should remove event handlers', () => {
      expect(sanitizeInput('text onclick=alert("xss")')).toBe('text alert("xss")');
    });

    it('should trim whitespace', () => {
      expect(sanitizeInput('  hello  ')).toBe('hello');
    });

    it('should handle clean input', () => {
      expect(sanitizeInput('Hello World')).toBe('Hello World');
    });
  });

  describe('sanitizeNumber', () => {
    it('should parse numeric strings', () => {
      expect(sanitizeNumber('123.45')).toBe(123.45);
      expect(sanitizeNumber('100')).toBe(100);
    });

    it('should handle negative numbers as absolute value', () => {
      expect(sanitizeNumber('-50')).toBe(50);
      expect(sanitizeNumber(-75)).toBe(75);
    });

    it('should return 0 for invalid input', () => {
      expect(sanitizeNumber('invalid')).toBe(0);
      expect(sanitizeNumber('abc123')).toBe(0);
    });

    it('should handle valid numbers', () => {
      expect(sanitizeNumber(42)).toBe(42);
      expect(sanitizeNumber(3.14)).toBe(3.14);
    });
  });

  describe('encodeQueryParam', () => {
    it('should encode special characters', () => {
      expect(encodeQueryParam('hello world')).toBe('hello%20world');
      expect(encodeQueryParam('test&value=1')).toBe('test%26value%3D1');
    });

    it('should sanitize before encoding', () => {
      const result = encodeQueryParam('<script>test</script>');
      expect(result).not.toContain('<');
      expect(result).not.toContain('>');
    });
  });

  describe('isValidJwtFormat', () => {
    it('should validate correct JWT format', () => {
      const validToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIn0.dozjgNryP4J3jVmNHl0w5N_XgL0n3I9PlFUP0THsR8U';
      expect(isValidJwtFormat(validToken)).toBe(true);
    });

    it('should reject invalid JWT format', () => {
      expect(isValidJwtFormat('invalid.token')).toBe(false);
      expect(isValidJwtFormat('not-a-jwt')).toBe(false);
      expect(isValidJwtFormat('')).toBe(false);
    });

    it('should accept JWT without signature', () => {
      const tokenWithoutSig = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIn0.';
      expect(isValidJwtFormat(tokenWithoutSig)).toBe(true);
    });
  });
});

