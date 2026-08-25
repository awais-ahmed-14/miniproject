/**
 * api.js
 * Central place for every call the frontend makes to the backend.
 *
 * Now wired up to the real Express server in Backend/ (see
 * Backend/routes/authRoutes.js). If the backend isn't running, these
 * calls will fail with a network error — start it first:
 *   cd Backend && npm install && npm start
 */

// Backend runs on a different port than the frontend during local dev
// (e.g. Live Server on 5500, backend on 5000), so this needs the full
// origin, not a relative path. Update this if you deploy the backend
// somewhere else.
const API_BASE_URL = "http://localhost:5000/api";

/**
 * Shared response handler: parses JSON and throws a readable error if the
 * request failed, so callers can just `catch (err) { err.message }`.
 * @param {Response} res
 */
async function parseResponse(res) {
  let data = {};
  try {
    data = await res.json();
  } catch {
    // response had no JSON body (e.g. network-level failure upstream)
  }

  if (!res.ok) {
    throw new Error(data.message || `Request failed with status ${res.status}.`);
  }

  return data;
}

/**
 * Log a user in.
 * @param {{ email: string, password: string, role: string }} credentials
 * @returns {Promise<{ token: string, user: { id: string, name: string, email: string, role: string } }>}
 */
async function loginUser({ email, password, role }) {
  let res;
  try {
    res = await fetch(`${API_BASE_URL}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password, role }),
    });
  } catch {
    throw new Error("Couldn't reach the server. Is the backend running on http://localhost:5000?");
  }
  return parseResponse(res);
}

/**
 * Register a new user.
 * @param {{ name: string, email: string, password: string, role: string }} details
 * @returns {Promise<{ token: string, user: { id: string, name: string, email: string, role: string } }>}
 */
async function registerUser({ name, email, password, role }) {
  let res;
  try {
    res = await fetch(`${API_BASE_URL}/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password, role }),
    });
  } catch {
    throw new Error("Couldn't reach the server. Is the backend running on http://localhost:5000?");
  }
  return parseResponse(res);
}

window.api = {
  loginUser,
  registerUser,
};