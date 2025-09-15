import { apiClient } from './apiClient.js';

// 🔐 Fonction login
export const login = async (email, password) => {
  const result = await apiClient('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password })
  });
  return result;
};

// 🔐 Fonction register
export const register = async (firstname, lastname, email, password) => {
  const result = await apiClient('/auth/register', {
    method: 'POST',
    body: JSON.stringify({ firstname, lastname, email, password })
  });
  return result;
};

// 🔐 Fonction pour récupérer les infos utilisateur
export const getMe = async () => {
  try {
    const result = await apiClient('/auth/me', {
      method: 'GET'
    });
    return result;
  } catch (error) {
    console.error('Erreur getMe:', error);
    throw error;
  }
};

// 🔐 Fonction logout
export const logout = async () => {
  try {
    const result = await apiClient('/auth/logout', {
      method: 'POST'
    });
    return result;
  } catch (error) {
    console.error('Erreur logout:', error);
    throw error;
  }
};