
import api from "./api";

export const getProducts = async (page = 1, limit = 12) => {
  const response = await api.get("/products", {
    params: { page, limit },
  });

  return response.data.data;
};

export const getProductBySlug = async (slug) => {
  const response = await api.get(`/products/slug/${slug}`);

  return response.data.data;
};

export const searchProducts = async (query, page = 1, limit = 12) => {
  const response = await api.get("/products/search", {
    params: { q: query, page, limit },
  });

  return response.data.data;
};
