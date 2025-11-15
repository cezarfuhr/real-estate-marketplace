import axios, { AxiosInstance } from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

class ApiService {
  private api: AxiosInstance;

  constructor() {
    this.api = axios.create({
      baseURL: `${API_URL}/api`,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Interceptor para adicionar token
    this.api.interceptors.request.use((config) => {
      const token = this.getToken();
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    });
  }

  private getToken(): string | null {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('token');
    }
    return null;
  }

  setToken(token: string): void {
    if (typeof window !== 'undefined') {
      localStorage.setItem('token', token);
    }
  }

  removeToken(): void {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('token');
    }
  }

  // Auth
  async register(data: { email: string; password: string; name: string; phone?: string }) {
    const response = await this.api.post('/auth/register', data);
    return response.data;
  }

  async login(email: string, password: string) {
    const response = await this.api.post('/auth/login', { email, password });
    if (response.data.token) {
      this.setToken(response.data.token);
    }
    return response.data;
  }

  async getProfile() {
    const response = await this.api.get('/auth/profile');
    return response.data;
  }

  logout(): void {
    this.removeToken();
  }

  // Properties
  async getProperties(filters?: any) {
    const response = await this.api.get('/properties', { params: filters });
    return response.data;
  }

  async getProperty(id: string) {
    const response = await this.api.get(`/properties/${id}`);
    return response.data;
  }

  async getFeaturedProperties() {
    const response = await this.api.get('/properties/featured');
    return response.data;
  }

  async createProperty(data: any) {
    const response = await this.api.post('/properties', data);
    return response.data;
  }

  async updateProperty(id: string, data: any) {
    const response = await this.api.put(`/properties/${id}`, data);
    return response.data;
  }

  async deleteProperty(id: string) {
    const response = await this.api.delete(`/properties/${id}`);
    return response.data;
  }

  // Images
  async uploadImages(propertyId: string, files: File[]) {
    const formData = new FormData();
    files.forEach((file) => {
      formData.append('images', file);
    });

    const response = await this.api.post(`/images/${propertyId}`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  }

  async deleteImage(imageId: string) {
    const response = await this.api.delete(`/images/${imageId}`);
    return response.data;
  }

  async setPrimaryImage(imageId: string) {
    const response = await this.api.patch(`/images/${imageId}/primary`);
    return response.data;
  }
}

export const apiService = new ApiService();
export default apiService;
