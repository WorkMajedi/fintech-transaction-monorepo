/**
 * Formatting Utilities Tests
 */

import {
  formatCurrency,
  formatDate,
  formatRelativeTime,
  formatCompactNumber,
  truncateText,
  formatPercentage,
} from '../formatting';

describe('Formatting Utilities', () => {
  describe('formatCurrency', () => {
    it('should format positive amounts correctly', () => {
      expect(formatCurrency(1000)).toBe('$1,000.00');
      expect(formatCurrency(1234.56)).toBe('$1,234.56');
    });

    it('should format negative amounts correctly', () => {
      expect(formatCurrency(-500)).toBe('-$500.00');
    });

    it('should handle zero', () => {
      expect(formatCurrency(0)).toBe('$0.00');
    });

    it('should handle different currencies', () => {
      const result = formatCurrency(1000, 'EUR', 'de-DE');
      expect(result).toContain('1');
      expect(result).toContain('000');
    });
  });

  describe('formatDate', () => {
    it('should format ISO date string correctly', () => {
      const date = '2024-01-15T10:30:00.000Z';
      const result = formatDate(date);
      expect(result).toMatch(/Jan \d{2}, 2024/);
    });

    it('should handle invalid dates', () => {
      expect(formatDate('invalid-date')).toBe('Invalid date');
    });

    it('should support custom format strings', () => {
      const date = '2024-01-15T10:30:00.000Z';
      const result = formatDate(date, 'yyyy-MM-dd');
      expect(result).toBe('2024-01-15');
    });
  });

  describe('formatCompactNumber', () => {
    it('should format thousands with K suffix', () => {
      expect(formatCompactNumber(1500)).toBe('1.5K');
      expect(formatCompactNumber(2300)).toBe('2.3K');
    });

    it('should format millions with M suffix', () => {
      expect(formatCompactNumber(1500000)).toBe('1.5M');
      expect(formatCompactNumber(2300000)).toBe('2.3M');
    });

    it('should not add suffix for small numbers', () => {
      expect(formatCompactNumber(999)).toBe('999');
      expect(formatCompactNumber(50)).toBe('50');
    });
  });

  describe('truncateText', () => {
    it('should truncate long text with ellipsis', () => {
      const text = 'This is a very long text that needs to be truncated';
      expect(truncateText(text, 20)).toBe('This is a very long ...');
    });

    it('should not truncate text shorter than maxLength', () => {
      const text = 'Short text';
      expect(truncateText(text, 20)).toBe('Short text');
    });

    it('should handle exact length', () => {
      const text = 'Exact';
      expect(truncateText(text, 5)).toBe('Exact');
    });
  });

  describe('formatPercentage', () => {
    it('should format percentage with default decimals', () => {
      expect(formatPercentage(25.5)).toBe('25.5%');
      expect(formatPercentage(50)).toBe('50.0%');
    });

    it('should support custom decimal places', () => {
      expect(formatPercentage(33.333, 2)).toBe('33.33%');
      expect(formatPercentage(66.6666, 0)).toBe('67%');
    });
  });
});

