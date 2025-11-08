import axios from 'axios';

// Base URL apuntando al endpoint del backend para series
const API_BASE_URL = `${import.meta.env.VITE_API_URL}/serie`;

export type Serie = {
  id?: number;
  nombre: string;
  sinopsis?: string;
  actores?: string;
  duracion?: number;
  tipo?: string;
  categoria?: string;
  aniolanzamiento?: number;
  director?: string;
}

export const getSeries = async () => {
  return await axios.get(API_BASE_URL);
};

export const createSerie = async (serie: Serie) => {
  return await axios.post(`${API_BASE_URL}/create/`, serie);
};

export const updateSerie = async (id: number, serie: Serie) => {
  return await axios.put(`${API_BASE_URL}/update/${id}`, serie);
};

export const deleteSerie = async (id: number) => {
  return await axios.delete(`${API_BASE_URL}/delete/${id}`);
};

export const findSerieByNombre = async (nombre: string) => {
  return await axios.get(`${API_BASE_URL}/buscar/${encodeURIComponent(nombre)}`);
};
