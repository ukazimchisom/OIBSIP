const form = document.getElementById("login-form");
const errorEl = document.getElementById("login-error");

function showError(msg) {
  errorEl.textContent = msg;
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  showError("");

  const identifier = document.getElementById("login-identifier").value.trim();
  const password = document.getElementById("login-password").value;

  if (!identifier || !password) {
    return showError("Please fill in all fields.");
  }

  const user = findUser(identifier);

  // Always run a hash (even if user not found) to keep timing similar-ish.
  const salt = user ? user.salt : "00000000000000000000000000000000";
  const attemptHash = await hashPassword(password, salt);

  if (!user || user.passwordHash !== attemptHash) {
    // Deliberately generic — do not reveal which field is wrong.
    return showError("Invalid username/email or password.");
  }

  setSession(user.username);
  window.location.href = "dashboard.html";
});
