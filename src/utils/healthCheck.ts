import axios from 'axios';

const API_BASE_URL = 'http://localhost:5204/api';

export const checkBackendHealth = async (): Promise<boolean> => {
  try {
    const response = await axios.get(`${API_BASE_URL}/health`, {
      timeout: 3000,
    });
    return response.status === 200;
  } catch (error) {
    try {
      await axios.get('http://localhost:5204', {
        timeout: 3000,
      });
      return true;
    } catch (pingError) {
      return false;
    }
  }
};