import { apiRequest } from './api.js';

export function listReadings() {
  return apiRequest('/readings', { method: 'GET' });
}

export function createReading(payload) {
  return apiRequest('/readings', {
    method: 'POST',
    body: JSON.stringify(payload)
  });
}

export function updateReading(id, payload) {
  return apiRequest(`/readings/${id}`, {
    method: 'PUT',
    body: JSON.stringify(payload)
  });
}

export function deleteReading(id) {
  return apiRequest(`/readings/${id}`, { method: 'DELETE' });
}