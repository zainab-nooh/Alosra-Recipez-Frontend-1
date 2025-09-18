import api from './api';

export const recipeService = {
  async getCategories() {
    try {
      const response = await api.get('/api/categories/');
      return { success: true, data: response.data };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.detail || 'Failed to fetch categories' 
      };
    }
  },

  async getRecipesByCategory(categoryId, page = 1, limit = 10) {
    try {
      const skip = (page - 1) * limit;
      const response = await api.get(`/api/recipes/?category_id=${categoryId}&skip=${skip}&limit=${limit}`);
      return { success: true, data: response.data };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.detail || 'Failed to fetch recipes' 
      };
    }
  },

  async getAllRecipes(page = 1, limit = 10, categoryId = null, difficulty = null) {
    try {
      const skip = (page - 1) * limit;
      let url = `/api/recipes/?skip=${skip}&limit=${limit}`;
      
      if (categoryId) {
        url += `&category_id=${categoryId}`;
      }
      if (difficulty) {
        url += `&difficulty=${difficulty}`;
      }
      
      const response = await api.get(url);
      return { success: true, data: response.data };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.detail || 'Failed to fetch recipes' 
      };
    }
  },

  async getRecipeById(recipeId) {
    try {
      const response = await api.get(`/api/recipes/${recipeId}`);
      return { success: true, data: response.data };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.detail || 'Failed to fetch recipe details' 
      };
    }
  },

  async getRecipeWithPricing(recipeId, people = 1) {
    try {
      const response = await api.get(`/api/recipes/${recipeId}/pricing?people=${people}`);
      return { success: true, data: response.data };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.detail || 'Failed to fetch recipe pricing' 
      };
    }
  },
};