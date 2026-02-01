import axios from "axios";

const API_URL = "https://fakestoreapi.com/products";

export const getAllProducts = async () => {
  try {
    const response = await axios.get(API_URL);
    return response.data;
  } catch (error) {
    const errorMessage =
      error.response?.data?.message ||
      error.response?.data?.error ||
      "Failed to fetch data from API";
    throw new Error(errorMessage);
  }
};

export const createProduct = async (dataProduct) => {
  try {
    const response = await axios.post(API_URL, dataProduct);
    return response.data;
  } catch (error) {
    const errorMessage =
      error.response?.data?.message ||
      error.response?.data?.error ||
      "Failed to create product";
    throw new Error(errorMessage);
  }
};

export const updateProduct = async (id, dataProduct) => {
  try {
    const response = await axios.put(`${API_URL}/${id}`, dataProduct);
    return response.data;
  } catch (error) {
    const errorMessage =
      error.response?.data?.message ||
      error.response?.data?.error ||
      "Failed to update product";
    throw new Error(errorMessage);
  }
};

export const deleteProduct = async (id) => {
  try {
    const response = await axios.delete(`${API_URL}/${id}`);
    return response.data;
  } catch (error) {
    const errorMessage =
      error.response?.data?.message ||
      error.response?.data?.error ||
      "Failed to delete product";
    throw new Error(errorMessage);
  }
};
