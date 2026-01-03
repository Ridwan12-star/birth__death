// API Configuration
// This allows the frontend to work with both local and deployed backends

const getApiUrl = () => {
  // In production, use the deployed backend URL
  // In development, use the proxy (which points to localhost:5001)
  if (import.meta.env.PROD) {
    // Use environment variable if set, otherwise fallback to relative path
    return import.meta.env.VITE_API_URL || '/api';
  }
  // In development, use the Vite proxy
  return '/api';
};

export const API_BASE_URL = getApiUrl();

// Helper function to make API calls
export const apiCall = async (endpoint, options = {}) => {
  const url = `${API_BASE_URL}${endpoint}`;
  const response = await fetch(url, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  });
  return response;
};

