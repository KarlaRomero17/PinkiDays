import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Config from '../config/config';
import { db } from '../db/database';

const api = axios.create({
  baseURL: Config.API_BASE_URL,
  timeout: 10000,
});

api.interceptors.request.use(
  async (config) => {
    const token = await AsyncStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export const CycleServices = {
  saveData: async (cycleData) => {
    try {
      const response = await api.post('/ciclo', cycleData);
      return response.data;
    } catch (apiError) {
      return new Promise((resolve, reject) => {
        db.transaction(tx => {
          tx.executeSql(
            `INSERT INTO cycle_data (fecha, sintomas, flujo, estado_animo, notas, temperatura) 
             VALUES (?, ?, ?, ?, ?, ?)`,
            [
              cycleData.fecha,
              JSON.stringify(cycleData.sintomas || []),
              cycleData.flujo,
              cycleData.estadoAnimo,
              cycleData.notas,
              cycleData.temperatura
            ],
            (_, result) => {
              resolve({ 
                localId: result.insertId, 
                message: 'Guardado localmente',
                syncStatus: 0
              });
            },
            (_, error) => {
              reject({ message: 'Error al guardar datos' });
            }
          );
        });
      });
    }
  },

  getHistory: async () => {
    try {
      const response = await api.get('/ciclo/historial');
      return response.data;
    } catch (apiError) {
      return new Promise((resolve, reject) => {
        db.transaction(tx => {
          tx.executeSql(
            'SELECT * FROM cycle_data ORDER BY fecha DESC',
            [],
            (_, { rows }) => {
              const history = rows._array.map(item => ({
                _id: `local_${item.id}`,
                fecha: item.fecha,
                sintomas: JSON.parse(item.sintomas || '[]'),
                flujo: item.flujo,
                estadoAnimo: item.estado_animo,
                notas: item.notas,
                temperatura: item.temperatura,
                syncStatus: item.sync_status,
                createdAt: item.created_at
              }));
              resolve(history);
            },
            (_, error) => {
              reject({ message: 'Error al obtener historial' });
            }
          );
        });
      });
    }
  }
};

export default CycleServices;