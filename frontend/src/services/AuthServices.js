import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Config from '../config/config';

const api = axios.create({
  baseURL: Config.API_BASE_URL,
  timeout: 10000,
});

export const AuthServices = {
  login: async (email, password) => {
    try {
      console.log('Conectando a:', Config.API_BASE_URL);
      const response = await api.post('/auth/login', { email, password });
      const { token, ...userData } = response.data;
      
      await AsyncStorage.setItem('token', token);
      await AsyncStorage.setItem('user', JSON.stringify(userData));
      
      return response.data;
    } catch (error) {
      let errorMessage = 'Error de conexión';
      
      if (error.response) {
        errorMessage = error.response.data?.message || `Error ${error.response.status}`;
      } else if (error.request) {
        errorMessage = 'No se puede conectar al servidor. Verifica la IP en src/config/config.js';
      } else {
        errorMessage = error.message;
      }
      
      throw { message: errorMessage };
    }
  },

  register: async (userData) => {
    try {
      console.log('Registrando en:', Config.API_BASE_URL);
      const response = await api.post('/auth/registro', userData);
      const { token, ...userInfo } = response.data;
      
      await AsyncStorage.setItem('token', token);
      await AsyncStorage.setItem('user', JSON.stringify(userInfo));
      
      return response.data;
    } catch (error) {
      let errorMessage = 'Error de conexión';
      
      if (error.response) {
        errorMessage = error.response.data?.message || `Error ${error.response.status}`;
      } else if (error.request) {
        errorMessage = 'No se puede conectar al servidor. Verifica la IP en src/config/config.js';
      } else {
        errorMessage = error.message;
      }
      
      throw { message: errorMessage };
    }
  },

  logout: async () => {
    try {
      await AsyncStorage.removeItem('token');
      await AsyncStorage.removeItem('user');
    } catch (error) {
      console.error('Error durante logout:', error);
    }
  }
};

export default AuthServices;