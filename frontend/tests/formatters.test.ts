import {
  formatCurrency,
  formatNumber,
  formatArea,
  getPropertyTypeLabel,
  getTransactionTypeLabel,
} from '../src/utils/formatters';

describe('Formatters', () => {
  describe('formatCurrency', () => {
    it('should format number as BRL currency', () => {
      expect(formatCurrency(1000)).toBe('R$ 1.000,00');
      expect(formatCurrency(1500000)).toBe('R$ 1.500.000,00');
    });
  });

  describe('formatNumber', () => {
    it('should format number with thousands separator', () => {
      expect(formatNumber(1000)).toBe('1.000');
      expect(formatNumber(1500000)).toBe('1.500.000');
    });
  });

  describe('formatArea', () => {
    it('should format area with m² unit', () => {
      expect(formatArea(150)).toBe('150 m²');
      expect(formatArea(1500)).toBe('1.500 m²');
    });
  });

  describe('getPropertyTypeLabel', () => {
    it('should return correct property type label', () => {
      expect(getPropertyTypeLabel('house')).toBe('Casa');
      expect(getPropertyTypeLabel('apartment')).toBe('Apartamento');
      expect(getPropertyTypeLabel('commercial')).toBe('Comercial');
      expect(getPropertyTypeLabel('land')).toBe('Terreno');
    });
  });

  describe('getTransactionTypeLabel', () => {
    it('should return correct transaction type label', () => {
      expect(getTransactionTypeLabel('sale')).toBe('Venda');
      expect(getTransactionTypeLabel('rent')).toBe('Aluguel');
    });
  });
});
