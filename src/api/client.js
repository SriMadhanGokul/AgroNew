/*
 * API layer.
 *
 * There is no backend bundled with this project, so every call resolves against
 * the local mock data in src/data. The functions keep the same shape a real
 * Axios/fetch integration would have, so pages never need to change when a
 * backend is connected.
 *
 * To connect a real API later:
 *   1. Set VITE_API_BASE_URL in a .env file (for example https://api.agrospace.in).
 *   2. Replace the body of `request` below with fetch/axios against that base URL.
 */
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '';
export const USING_MOCK_API = !API_BASE_URL;

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/** Simulates network latency and optional failure, then returns data. */
export async function request(data, { delay = 450, fail = false } = {}) {
  await wait(delay);
  if (fail) {
    throw new Error('Something went wrong while contacting the server. Please try again.');
  }
  // Clone so callers cannot mutate the shared mock data.
  return structuredClone(data);
}

/** Simulated form submission. Resolves with a reference id. */
export async function submitForm(endpoint, payload) {
  await wait(900);
  if (!endpoint) throw new Error('Missing endpoint');
  return { ok: true, reference: `AG-${Date.now().toString(36).toUpperCase()}`, payload };
}
