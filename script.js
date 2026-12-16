const btn = document.getElementById("theme-btn");

if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
  btn.textContent = "Light mode";
}

btn.addEventListener("click", function () {
  document.body.classList.toggle("dark");
  const isDark = document.body.classList.contains("dark");
  btn.textContent = isDark ? "Light mode" : "Dark mode";
  localStorage.setItem("theme", isDark ? "dark" : "light");
});

const form = document.getElementById("contact-form");

if (form) {
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();
    const note = document.getElementById("form-message");

    if (name.length < 2) {
      note.textContent = "Please enter your name.";
      note.style.color = "red";
    } else if (!email.includes("@") || !email.includes(".")) {
      note.textContent = "Please enter a valid email address.";
      note.style.color = "red";
    } else if (message.length < 10) {
      note.textContent = "Your message must be at least 10 characters.";
      note.style.color = "red";
    } else {
      note.textContent = "Thank you! Your message was sent.";
      note.style.color = "green";
      form.reset();
    }
  });
}