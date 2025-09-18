import api from './api';

export const orderService = {
  async createOrder(orderData) {
    try {
      const response = await api.post('/api/orders/', orderData);
      return { success: true, data: response.data };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.detail || 'Failed to create order' 
      };
    }
  },

  async getOrders(skip = 0, limit = 20) {
    try {
      const response = await api.get(`/api/orders/?skip=${skip}&limit=${limit}`);
      return { success: true, data: response.data };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.detail || 'Failed to fetch orders' 
      };
    }
  },

  async getOrderById(orderId) {
    try {
      const response = await api.get(`/api/orders/${orderId}`);
      return { success: true, data: response.data };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.detail || 'Failed to fetch order details' 
      };
    }
  },

  async updateOrderStatus(orderId, newStatus) {
    try {
      const response = await api.put(`/api/orders/${orderId}/status`, { status: newStatus });
      return { success: true, data: response.data };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.detail || 'Failed to update order status' 
      };
    }
  },
};