import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3001',
  timeout: 8000,
  headers: { 'Content-Type': 'application/json' },
});

export const getGastos = async () => {
  const { data } = await api.get('/gastos');
  return data;
};

export const getCategorias = async () => {
  const { data } = await api.get('/categorias');
  return data;
};

export const createGasto = async (gasto) => {
  const { data } = await api.post('/gastos', gasto);
  return data;
};

export const deleteGasto = async (id) => {
  await api.delete(`/gastos/${id}`);
  return id;
};

export const updateGasto = async (id, gasto) => {
  const { data } = await api.put(`/gastos/${id}`, gasto);
  return data;
};

export default api;