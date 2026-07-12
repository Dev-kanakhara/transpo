/**
 * API Service Layer
 * All HTTP calls go through here. Set VITE_API_BASE_URL in .env to point
 * at your real backend. While the backend is unavailable the app falls back
 * to the local mock data automatically.
 */

const BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000/api';

async function request(method, path, body) {
  const res = await fetch(`${BASE}${path}`, {
    method,
    headers: { 'Content-Type': 'application/json' },
    ...(body ? { body: JSON.stringify(body) } : {}),
  });
  if (!res.ok) {
    const msg = await res.text().catch(() => res.statusText);
    throw new Error(`[${method} ${path}] ${res.status}: ${msg}`);
  }
  return res.json();
}

const get    = (path)         => request('GET',    path);
const post   = (path, body)   => request('POST',   path, body);
const patch  = (path, body)   => request('PATCH',  path, body);
const del    = (path)         => request('DELETE', path);

// ── Vehicles ──────────────────────────────────────────────────────────────────
export const vehiclesApi = {
  list:   ()           => get('/vehicles'),
  create: (data)       => post('/vehicles', data),
  update: (id, patch_) => patch(`/vehicles/${id}`, patch_),
  remove: (id)         => del(`/vehicles/${id}`),
};

// ── Drivers ───────────────────────────────────────────────────────────────────
export const driversApi = {
  list:   ()           => get('/drivers'),
  create: (data)       => post('/drivers', data),
  update: (id, patch_) => patch(`/drivers/${id}`, patch_),
};

// ── Trips ─────────────────────────────────────────────────────────────────────
export const tripsApi = {
  list:         ()              => get('/trips'),
  create:       (data)          => post('/trips', data),
  updateStatus: (id, patch_)    => patch(`/trips/${id}/status`, patch_),
};

// ── Maintenance ───────────────────────────────────────────────────────────────
export const maintenanceApi = {
  list:     ()           => get('/maintenance'),
  create:   (data)       => post('/maintenance', data),
  update:   (id, patch_) => patch(`/maintenance/${id}`, patch_),
};

// ── Expenses ──────────────────────────────────────────────────────────────────
export const expensesApi = {
  list:   ()     => get('/expenses'),
  create: (data) => post('/expenses', data),
};

// ── Fuel Logs ─────────────────────────────────────────────────────────────────
export const fuelLogsApi = {
  list:   ()     => get('/fuel-logs'),
  create: (data) => post('/fuel-logs', data),
};

// ── Notifications ─────────────────────────────────────────────────────────────
export const notificationsApi = {
  list:       ()   => get('/notifications'),
  markRead:   (id) => patch(`/notifications/${id}/read`, {}),
  markAllRead: ()  => patch('/notifications/read-all', {}),
  clear:       ()  => del('/notifications'),
};
