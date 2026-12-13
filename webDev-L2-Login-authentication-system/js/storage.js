// storage.js — user store + hashing helpers.
// NOTE: Browser-side hashing is for demo only. Real apps must hash server-side.

const USERS_KEY = "auth.users";
const SESSION_KEY = "auth.session";

// --- Hashing ---
async function sha256Hex(text) {
  const buf = new TextEncoder().encode(text);
  const digest = await crypto.subtle.digest("SHA-256", buf);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function randomSalt() {
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

async function hashPassword(password, salt) {
  return sha256Hex(`${salt}:${password}`);
}

// --- Users ---
function getUsers() {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
  } catch {
    return [];
  }
}

function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function findUser(identifier) {
  const id = identifier.trim().toLowerCase();
  return getUsers().find(
    (u) => u.username.toLowerCase() === id || u.email.toLowerCase() === id
  );
}

async function createUser({ username, email, password }) {
  const users = getUsers();
  const salt = randomSalt();
  const passwordHash = await hashPassword(password, salt);
  users.push({
    username: username.trim(),
    email: email.trim(),
    salt,
    passwordHash,
  });
  saveUsers(users);
}

// --- Session ---
function setSession(username) {
  localStorage.setItem(SESSION_KEY, JSON.stringify({ username, ts: Date.now() }));
}

function getSession() {
  try {
    return JSON.parse(localStorage.getItem(SESSION_KEY));
  } catch {
    return null;
  }
}

function clearSession() {
  localStorage.removeItem(SESSION_KEY);
}