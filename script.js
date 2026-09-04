document.addEventListener("DOMContentLoaded", () => {
  // Smooth navigation
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      const selector = link.getAttribute("href");

      if (!selector || selector === "#") {
        return;
      }

      const target = document.querySelector(selector);

      if (!target) {
        return;
      }

      event.preventDefault();

      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });
  });

  // Prevent the unfinished contact form
  // from refreshing the page.
  const form = document.querySelector(".message-body form");

  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();

      alert("Messaging system coming soon :)");
    });
  }
});
