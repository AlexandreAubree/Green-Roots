import { apiClient } from './apiClient.js';

export const getAllUser = async () => {
  return await apiClient('/user', { 
    method: 'GET' 
  });
};

// modifier un utilisateur
export const updateUser = async (id, data) => {
  return await apiClient(`/user/${id}`, { 
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
    credentials: 'include',
  });
};

// Modifier le mot de passe de l'utilisateur connecté
export const updatePassword = async (data) => {
  return await apiClient(`/user/me/password`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
    credentials: "include",
  });
};