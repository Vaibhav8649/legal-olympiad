
import axios from "axios";
//import API_BASE_URL from "../config/config";
import API_BASE_URL from "../../Config/apiConfig"

// Common GET function
export async function apiGet(endpoint, token, params = {}) {
  try {
    const response = await axios.get(`${API_BASE_URL}${endpoint}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      params,
    });
    return response.data;
  } catch (error) {
    console.error("GET request failed:", error);
    throw error;
  }
}

// Common POST function
export async function apiPost(endpoint, data = {}, token) {
  try {
    const response = await axios.post(`${API_BASE_URL}${endpoint}`, data, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (error) {
    console.error("POST request failed:", error);
    throw error;
  }
}
