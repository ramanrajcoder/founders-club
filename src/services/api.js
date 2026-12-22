/**
 * The single integration point for a backend.
 * Without VITE_API_URL the site runs in demonstration mode: nothing is transmitted or stored.
 */
const API_URL = import.meta.env.VITE_API_URL;

async function post(path, payload) {
  if (!API_URL) return { delivered: false };

  const response = await fetch(`${API_URL}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!response.ok) throw new Error(`Request failed with status ${response.status}`);
  return { delivered: true };
}

export const submitApplication = (application) => post('/applications', application);
export const requestSeat = (reservation) => post('/reservations', reservation);
