/**
 * Validation Utilities Tests
 */

import { transactionSchema, loginSchema, registerSchema } from '../validation';

describe('Validation Schemas', () => {
  describe('transactionSchema', () => {
    it('should validate valid transaction data', async () => {
      const validData = {
        type: 'deposit',
        amount: 500,
        description: 'Test transaction',
        category: 'Testing',
      };

      await expect(transactionSchema.validate(validData)).resolves.toEqual(validData);
    });

    it('should reject invalid type', async () => {
      const invalidData = {
        type: 'invalid',
        amount: 500,
        description: 'Test',
        category: 'Test',
      };

      await expect(transactionSchema.validate(invalidData)).rejects.toThrow();
    });

    it('should reject negative amount', async () => {
      const invalidData = {
        type: 'deposit',
        amount: -500,
        description: 'Test',
        category: 'Test',
      };

      await expect(transactionSchema.validate(invalidData)).rejects.toThrow();
    });

    it('should reject zero amount', async () => {
      const invalidData = {
        type: 'deposit',
        amount: 0,
        description: 'Test',
        category: 'Test',
      };

      await expect(transactionSchema.validate(invalidData)).rejects.toThrow();
    });

    it('should reject empty description', async () => {
      const invalidData = {
        type: 'deposit',
        amount: 500,
        description: '',
        category: 'Test',
      };

      await expect(transactionSchema.validate(invalidData)).rejects.toThrow();
    });

    it('should reject missing required fields', async () => {
      const invalidData = {
        type: 'deposit',
        amount: 500,
      };

      await expect(transactionSchema.validate(invalidData)).rejects.toThrow();
    });
  });

  describe('loginSchema', () => {
    it('should validate valid login credentials', async () => {
      const validData = {
        email: 'test@example.com',
        password: 'password123',
      };

      await expect(loginSchema.validate(validData)).resolves.toEqual(validData);
    });

    it('should reject invalid email format', async () => {
      const invalidData = {
        email: 'not-an-email',
        password: 'password123',
      };

      await expect(loginSchema.validate(invalidData)).rejects.toThrow();
    });

    it('should reject short password', async () => {
      const invalidData = {
        email: 'test@example.com',
        password: '12345',
      };

      await expect(loginSchema.validate(invalidData)).rejects.toThrow();
    });

    it('should reject empty fields', async () => {
      const invalidData = {
        email: '',
        password: '',
      };

      await expect(loginSchema.validate(invalidData)).rejects.toThrow();
    });
  });

  describe('registerSchema', () => {
    it('should validate valid registration data', async () => {
      const validData = {
        name: 'John Doe',
        email: 'john@example.com',
        password: 'password123',
        confirmPassword: 'password123',
      };

      await expect(registerSchema.validate(validData)).resolves.toMatchObject({
        name: validData.name,
        email: validData.email,
        password: validData.password,
      });
    });

    it('should reject mismatched passwords', async () => {
      const invalidData = {
        name: 'John Doe',
        email: 'john@example.com',
        password: 'password123',
        confirmPassword: 'different',
      };

      await expect(registerSchema.validate(invalidData)).rejects.toThrow();
    });

    it('should reject short name', async () => {
      const invalidData = {
        name: 'J',
        email: 'john@example.com',
        password: 'password123',
        confirmPassword: 'password123',
      };

      await expect(registerSchema.validate(invalidData)).rejects.toThrow();
    });

    it('should reject invalid email', async () => {
      const invalidData = {
        name: 'John Doe',
        email: 'not-an-email',
        password: 'password123',
        confirmPassword: 'password123',
      };

      await expect(registerSchema.validate(invalidData)).rejects.toThrow();
    });

    it('should reject weak password', async () => {
      const invalidData = {
        name: 'John Doe',
        email: 'john@example.com',
        password: '123',
        confirmPassword: '123',
      };

      await expect(registerSchema.validate(invalidData)).rejects.toThrow();
    });
  });
});
