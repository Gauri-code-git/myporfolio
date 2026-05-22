// Contact form validation
document.getElementById('contact-form').addEventListener('submit', function (e) {
    e.preventDefault();
  
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    const status = document.getElementById('form-status');
  
    if (name && email && message) {
      status.textContent = "Thanks for your message, " + name + "!";
      status.style.color = "green";
      this.reset();
    } else {
      status.textContent = "Please fill in all fields.";
      status.style.color = "red";
    }
  });
  
  // Dark mode toggle
  const toggleBtn = document.getElementById("dark-mode-toggle");
  
  toggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
  
    // Toggle icon
    if (document.body.classList.contains("dark-mode")) {
      toggleBtn.textContent = "☀️";
    } else {
      toggleBtn.textContent = "🌙";
    }
  });