document.addEventListener("DOMContentLoaded", function () {
  const sendLink = document.getElementById("sendMailLink");
  const form = document.getElementById("contactForm");

  if (!sendLink || !form) return;

  sendLink.addEventListener("click", function (e) {
    e.preventDefault();

    const name = document.getElementById("name-field").value.trim();
    const email = document.getElementById("email-field").value.trim();
    const subject = document.getElementById("subject-field").value.trim();
    const message = document.getElementById("message-field").value.trim();

    if (!name || !email || !subject || !message) {
      alert("Por favor, completa todos los campos antes de enviar.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      alert("Por favor, ingresa un correo electrónico válido.");
      return;
    }

    const mailtoLink = "mailto:datafernan@gmail.com"
      + "?subject=" + encodeURIComponent(subject)
      + "&body=" + encodeURIComponent(
        "Nombre: " + name + "\n"
        + "Email: " + email + "\n\n"
        + "Mensaje:\n" + message
      );

    window.location.href = mailtoLink;
  });
});
