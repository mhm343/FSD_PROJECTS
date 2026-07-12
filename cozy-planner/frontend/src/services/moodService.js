import { apiRequest } from './api.js';

export function listMoods() {
  return apiRequest('/moods', { method: 'GET' });
}

export function createMood(payload) {
  return apiRequest('/moods', {
    method: 'POST',
    body: JSON.stringify(payload)
  });
}

export function updateMood(id, payload) {
  return apiRequest(`/moods/${id}`, {
    method: 'PUT',
    body: JSON.stringify(payload)
  });
}

export function deleteMood(id) {
  return apiRequest(`/moods/${id}`, { method: 'DELETE' });
}