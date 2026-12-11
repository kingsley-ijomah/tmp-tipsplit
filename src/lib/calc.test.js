import { describe, it, expect } from 'vitest';
import { calculateTip, calculateTotal, splitPerPerson, formatMoney } from './calc.js';

describe('calc', () => {
  it('calculates the tip amount', () => {
    expect(calculateTip(100, 15)).toBe(15);
  });

  it('calculates the total including tip', () => {
    expect(calculateTotal(80, 20)).toBe(96);
  });

  it('splits an evenly divisible total', () => {
    expect(splitPerPerson(100, 4)).toBe(25);
  });

  it('formats money with two decimals', () => {
    expect(formatMoney(7.5)).toBe('$7.50');
  });
});
