// src/services/nasaApi.js
import axios from 'axios';

const NASA_API_KEY = 'BvbeWbGEpkjiMyWSfKdfzqwtcQaTJplQAHunKanP'; // Substitua pela sua chave
const BASE_URL = 'https://api.nasa.gov';

const nasaApi = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
});

export const getAPOD = async (date = null) => {
  try {
    const params = {
      api_key: NASA_API_KEY,
      ...(date && { date }),
    };

    const response = await nasaApi.get('/planetary/apod', { params });
    return response.data;
  } catch (error) {
    console.error('Erro ao buscar APOD:', error);
    throw error;
  }
};

export const getMarsRoverPhotos = async (sol = 1000, camera = '') => {
  try {
    const params = {
      api_key: NASA_API_KEY,
      sol,
      ...(camera && { camera }),
    };

    const response = await nasaApi.get('/mars-photos/api/v1/rovers/curiosity/photos', { params });
    return response.data;
  } catch (error) {
    console.error('Erro ao buscar fotos de Marte:', error);
    throw error;
  }
};

export const getAsteroids = async (startDate, endDate) => {
  try {
    const params = {
      api_key: NASA_API_KEY,
      start_date: startDate,
      end_date: endDate,
    };

    const response = await nasaApi.get('/neo/rest/v1/feed', { params });
    return response.data;
  } catch (error) {
    console.error('Erro ao buscar asteroides:', error);
    throw error;
  }
};