import { calculateMortgage, calculateAffordablePrice } from '../src/utils/mortgage';

describe('Mortgage Calculator', () => {
  describe('calculateMortgage', () => {
    it('should calculate monthly payment correctly', () => {
      const result = calculateMortgage(300000, 10, 30, 60000);

      expect(result.monthlyPayment).toBeGreaterThan(0);
      expect(result.totalPayment).toBeGreaterThan(result.monthlyPayment);
      expect(result.totalInterest).toBeGreaterThan(0);
    });

    it('should generate amortization schedule', () => {
      const result = calculateMortgage(300000, 10, 5, 0);

      expect(result.amortizationSchedule).toHaveLength(60); // 5 years * 12 months
      expect(result.amortizationSchedule[0].month).toBe(1);
      expect(result.amortizationSchedule[59].balance).toBeCloseTo(0, 2);
    });
  });

  describe('calculateAffordablePrice', () => {
    it('should calculate affordable price based on income', () => {
      const price = calculateAffordablePrice(10000, 0.3, 10, 30);

      expect(price).toBeGreaterThan(0);
      expect(price).toBeLessThan(1000000);
    });
  });
});
