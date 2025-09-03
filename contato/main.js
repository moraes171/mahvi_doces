document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("confirmationForm");
  const msgBox = document.getElementById("confirmationMessage");

  
  emailjs.init("wflg1oAjnZgx1wtwP");


  form.addEventListener("submit", (event) => {
    event.preventDefault(); 
    msgBox.textContent = "Enviando...";

    emailjs.sendForm("service_lrwppyv", "template_221ak0j", form)
      .then((response) => {
        console.log("SUCCESS!", response.status, response.text);
        msgBox.textContent = "Mensagem enviada com sucesso!";
        msgBox.style.color = "black"
        form.reset();;
      })
      .catch((error) => {
        console.error("Erro no envio:", error);
        msgBox.textContent = "Erro ao enviar mensagem. Tente novamente.";
        msgBox.style.color = "red";
      });
  });


  const carouselElement = document.getElementById("carouselExampleControlsNoTouching");
  if (carouselElement) {
    new bootstrap.Carousel(carouselElement, {
      interval: 5000,
      ride: false 
    });
  }
});
