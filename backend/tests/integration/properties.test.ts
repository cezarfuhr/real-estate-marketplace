import request from 'supertest';
import app from '../../src/index';

describe('Properties API', () => {
  describe('GET /api/properties', () => {
    it('should return properties list', async () => {
      const response = await request(app)
        .get('/api/properties')
        .expect('Content-Type', /json/);

      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('properties');
      expect(response.body).toHaveProperty('pagination');
    });

    it('should filter properties by type', async () => {
      const response = await request(app)
        .get('/api/properties?propertyType=apartment')
        .expect('Content-Type', /json/);

      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('properties');
    });
  });

  describe('GET /api/properties/featured', () => {
    it('should return featured properties', async () => {
      const response = await request(app)
        .get('/api/properties/featured')
        .expect('Content-Type', /json/);

      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('properties');
      expect(Array.isArray(response.body.properties)).toBe(true);
    });
  });

  describe('GET /api/health', () => {
    it('should return health status', async () => {
      const response = await request(app)
        .get('/api/health')
        .expect('Content-Type', /json/);

      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('status', 'ok');
      expect(response.body).toHaveProperty('service', 'real-estate-backend');
    });
  });
});
