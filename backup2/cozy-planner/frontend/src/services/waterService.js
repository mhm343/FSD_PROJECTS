import { apiRequest } from './api.js';

export function listWater() {
  return apiRequest('/water', { method: 'GET' });
}

export function createWater(payload) {
  return apiRequest('/water', {
    method: 'POST',
    body: JSON.stringify(payload)
  });
}

export function updateWater(id, payload) {
  return apiRequest(`/water/${id}`, {
    method: 'PUT',
    body: JSON.stringify(payload)
  });
}

export function deleteWater(id) {
  return apiRequest(`/water/${id}`, { method: 'DELETE' });
}