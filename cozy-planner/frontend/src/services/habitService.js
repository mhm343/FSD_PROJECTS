import { apiRequest } from './api.js';

export function listHabits() {
  return apiRequest('/habits', { method: 'GET' });
}

export function createHabit(payload) {
  return apiRequest('/habits', {
    method: 'POST',
    body: JSON.stringify(payload)
  });
}

export function updateHabit(id, payload) {
  return apiRequest(`/habits/${id}`, {
    method: 'PUT',
    body: JSON.stringify(payload)
  });
}

export function deleteHabit(id) {
  return apiRequest(`/habits/${id}`, { method: 'DELETE' });
}