  document.getElementById("sendMailLink").addEventListener("click", function () {
    const name = document.getElementById("name-field").value;
    const email = document.getElementById("email-field").value;
    const subject = document.getElementById("subject-field").value;
    const message = document.getElementById("message-field").value;

    const mailtoLink = `mailto:data.fernan@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
      `Nombre: ${name}\nEmail: ${email}\n\nMensaje:\n${message}`
    )}`;

    this.href = mailtoLink;
  });