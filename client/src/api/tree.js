import { apiClient } from './apiClient.js';

// Récupérer tous les arbres
export const getAllTrees = async () => {
  return await apiClient('/trees', {
    method: 'GET'
  });
};

// Récupérer un arbre par ID
export const getTreeById = async (id) => {
  return await apiClient(`/trees/${id}`, {
    method: 'GET'
  });
};
