const botao = document.getElementById("botao");

if (botao) {
    botao.addEventListener("click", () => {
        window.location.href = "curriculo.html";
    });
}

const voltar = document.getElementById("voltar");

if (voltar) {
    voltar.addEventListener("click", () => {
        window.location.href = "index.html";
    });
}

const email = document.getElementById("email")

if (email) {
  email.addEventListener("click", () => {
  const textoOriginal = email.textContent;   navigator.clipboard.writeText(email.textContent);
  email.textContent = "E-mail Copiado!"
    event.preventDefault();
email.classList.add("copiado");
    setTimeout (() => {
      email.textContent = textoOriginal;
      email.classList.remove("copiado");
    }, 2000);
  
  });
  }


