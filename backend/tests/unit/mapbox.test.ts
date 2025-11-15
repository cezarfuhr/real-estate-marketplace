import { calculateDistance } from '../../src/services/mapboxService';

describe('Mapbox Service', () => {
  describe('calculateDistance', () => {
    it('should calculate distance between two points correctly', () => {
      // São Paulo e Rio de Janeiro (aproximadamente 357 km)
      const lat1 = -23.5505;
      const lon1 = -46.6333;
      const lat2 = -22.9068;
      const lon2 = -43.1729;

      const distance = calculateDistance(lat1, lon1, lat2, lon2);

      // Verificar se a distância está próxima de 357 km (com margem de erro)
      expect(distance).toBeGreaterThan(350);
      expect(distance).toBeLessThan(370);
    });

    it('should return 0 for same coordinates', () => {
      const distance = calculateDistance(0, 0, 0, 0);
      expect(distance).toBe(0);
    });
  });
});
