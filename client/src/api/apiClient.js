const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000';

/**
 * Fonction utilitaire pour faire des appels API
 * @param {string} path Le chemin de l'endpoint (ex: /login)
 * @param {object} options Les options de la requête (méthode, headers, body, etc.)
 * @returns La réponse de l'API au format JSON
 */
export async function apiClient(path, options = {}) {
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {})
  };

  const response = await fetch(`${BASE_URL}${path}`, {
    ...options,
    headers,
    credentials: 'include' // ← essentiel pour envoyer le cookie
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`API error: ${response.status} - ${errorText}`);
  }

  return response.json();
}
