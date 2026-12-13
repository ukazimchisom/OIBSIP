(function () {
  const session = getSession();
  if (!session) {
    window.location.replace("index.html");
    return;
  }

  function init() {
    document.getElementById("welcome-user").textContent = session.username;
    document.getElementById("logout-btn").addEventListener("click", () => {
      clearSession();
      window.location.replace("index.html");
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
