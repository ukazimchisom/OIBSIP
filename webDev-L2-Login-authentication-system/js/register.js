const form = document.getElementById("register-form");
const errorEl = document.getElementById("register-error");

function showError(msg) {
  errorEl.textContent = msg;
}

function validatePassword(pw) {
  if (pw.length < 8) return "Password must be at least 8 characters.";
  if (!/\d/.test(pw)) return "Password must contain at least one number.";
  return null;
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  showError("");

  const username = document.getElementById("reg-username").value.trim();
  const email = document.getElementById("reg-email").value.trim();
  const password = document.getElementById("reg-password").value;

  // Basic validation
  if (!username || !email || !password) {
    return showError("Please fill in all fields.");
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return showError("Please enter a valid email address.");
  }

  const pwError = validatePassword(password);
  if (pwError) return showError(pwError);

  // Duplicate check
  const users = getUsers();
  const clash = users.find(
    (u) =>
      u.username.toLowerCase() === username.toLowerCase() ||
      u.email.toLowerCase() === email.toLowerCase(),
  );
  if (clash) {
    return showError("An account with that username or email already exists.");
  }

  // Create user
  try {
    await createUser({ username, email, password });
    // Redirect to login
    window.location.href = "index.html";
  } catch (err) {
    showError("Something went wrong. Please try again.");
  }
});
