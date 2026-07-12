import { apiRequest } from './api.js';

export function listNotes() {
  return apiRequest('/notes', { method: 'GET' });
}

export function createNote(payload) {
  return apiRequest('/notes', {
    method: 'POST',
    body: JSON.stringify(payload)
  });
}

export function updateNote(id, payload) {
  return apiRequest(`/notes/${id}`, {
    method: 'PUT',
    body: JSON.stringify(payload)
  });
}

export function deleteNote(id) {
  return apiRequest(`/notes/${id}`, { method: 'DELETE' });
}