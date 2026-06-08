import { useCallback, useEffect, useState } from 'react';
import {
  getGastos,
  getCategorias,
  createGasto,
  deleteGasto,
  updateGasto,
} from '../services/gastos';

export function useGastos() {
  const [gastos, setGastos] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [g, c] = await Promise.all([getGastos(), getCategorias()]);
      setGastos(g);
      setCategorias(c);
    } catch (e) {
      setError('No se pudo conectar al servidor. ¿Está json-server corriendo en :3001?');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const addGasto = useCallback(async (nuevo) => {
    const creado = await createGasto(nuevo);
    setGastos((prev) => [...prev, creado]);
    return creado;
  }, []);

  const removeGasto = useCallback(async (id) => {
    await deleteGasto(id);
    setGastos((prev) => prev.filter((g) => g.id !== id));
  }, []);

  const editGasto = useCallback(async (id, cambios) => {
    const actualizado = await updateGasto(id, cambios);
    setGastos((prev) => prev.map((g) => (g.id === id ? { ...g, ...actualizado } : g)));
    return actualizado;
  }, []);

  return {
    gastos,
    categorias,
    loading,
    error,
    addGasto,
    removeGasto,
    editGasto,
    retry: load,
  };
}