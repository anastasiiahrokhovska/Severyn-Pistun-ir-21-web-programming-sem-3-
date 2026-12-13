'use strict';

// One place for every request to the REST API (folder api/)
const API_URL = 'http://localhost:8080/planes';

async function request(path = '', options = {}) {
  let response;
  try {
    response = await fetch(API_URL + path, {
      headers: { 'Content-Type': 'application/json' },
      ...options,
    });
  } catch (networkError) {
    throw new Error('Server is not available. Start it with "npm start" in the api folder');
  }

  if (response.status === 204) {
    return null;
  }

  const payload = await response.json();
  if (!response.ok) {
    throw new Error(payload.error);
  }
  return payload;
}

const planeApi = {
  list: () => request(),                                                   // GET    /planes
  get: (id) => request(`/${id}`),                                          // GET    /planes/:id
  create: (plane) => request('', { method: 'POST', body: JSON.stringify(plane) }),        // POST   /planes
  update: (id, plane) => request(`/${id}`, { method: 'PUT', body: JSON.stringify(plane) }), // PUT    /planes/:id
  remove: (id) => request(`/${id}`, { method: 'DELETE' }),                 // DELETE /planes/:id
};
