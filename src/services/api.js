const BASE_URL = 'https://fakestoreapi.com';

export const api = {
  getProducts: async () => {
    const response = await fetch(`${BASE_URL}/products`);
    return response.json();
  },
  getProductById: async (id) => {
    const response = await fetch(`${BASE_URL}/products/${id}`);
    return response.json();
  },
  getCategories: async () => {
    const response = await fetch(`${BASE_URL}/products/categories`);
    return response.json();
  }
};