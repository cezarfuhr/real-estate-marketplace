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

  // Favorites
  async getFavorites() {
    const response = await this.api.get('/favorites');
    return response.data;
  }

  async addFavorite(propertyId: string) {
    const response = await this.api.post(`/favorites/${propertyId}`);
    return response.data;
  }

  async removeFavorite(propertyId: string) {
    const response = await this.api.delete(`/favorites/${propertyId}`);
    return response.data;
  }

  async checkFavorite(propertyId: string) {
    const response = await this.api.get(`/favorites/${propertyId}/check`);
    return response.data;
  }

  // Visits
  async scheduleVisit(data: { propertyId: string; scheduledDate: string; notes?: string }) {
    const response = await this.api.post('/visits', data);
    return response.data;
  }

  async getUserVisits(status?: string) {
    const response = await this.api.get('/visits', { params: { status } });
    return response.data;
  }

  async getPropertyVisits(propertyId: string) {
    const response = await this.api.get(`/visits/property/${propertyId}`);
    return response.data;
  }

  async updateVisitStatus(visitId: string, status: string) {
    const response = await this.api.patch(`/visits/${visitId}/status`, { status });
    return response.data;
  }

  async cancelVisit(visitId: string) {
    const response = await this.api.delete(`/visits/${visitId}`);
    return response.data;
  }

  // Reviews
  async createReview(data: { propertyId: string; rating: number; comment?: string }) {
    const response = await this.api.post('/reviews', data);
    return response.data;
  }

  async getPropertyReviews(propertyId: string) {
    const response = await this.api.get(`/reviews/property/${propertyId}`);
    return response.data;
  }

  // Offers/Proposals
  async createOffer(data: { propertyId: string; amount: number; message?: string }) {
    const response = await this.api.post('/offers', data);
    return response.data;
  }

  async getUserOffers() {
    const response = await this.api.get('/offers');
    return response.data;
  }

  async getPropertyOffers(propertyId: string) {
    const response = await this.api.get(`/offers/property/${propertyId}`);
    return response.data;
  }

  async updateOfferStatus(offerId: string, status: string) {
    const response = await this.api.patch(`/offers/${offerId}/status`, { status });
    return response.data;
  }

  // Messages/Chat
  async sendMessage(data: { recipientId: string; propertyId?: string; message: string }) {
    const response = await this.api.post('/messages', data);
    return response.data;
  }

  async getConversations() {
    const response = await this.api.get('/messages/conversations');
    return response.data;
  }

  async getMessages(conversationId: string) {
    const response = await this.api.get(`/messages/${conversationId}`);
    return response.data;
  }

  // Notifications
  async getNotifications() {
    const response = await this.api.get('/notifications');
    return response.data;
  }

  async markNotificationAsRead(notificationId: string) {
    const response = await this.api.patch(`/notifications/${notificationId}/read`);
    return response.data;
  }

  // Alerts
  async createAlert(data: any) {
    const response = await this.api.post('/alerts', data);
    return response.data;
  }

  async getUserAlerts() {
    const response = await this.api.get('/alerts');
    return response.data;
  }

  // Analytics
  async getPropertyAnalytics(propertyId: string) {
    const response = await this.api.get(`/analytics/property/${propertyId}`);
    return response.data;
  }

  async getDashboardStats() {
    const response = await this.api.get('/analytics/dashboard');
    return response.data;
  }

  // Expor getToken para uso em componentes
  getToken(): string | null {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('token');
    }
    return null;
  }
}

export const apiService = new ApiService();
export default apiService;
