const ano = document.querySelector("#ano");
if (ano) ano.textContent = String(new Date().getFullYear());

const foto = document.querySelector("#foto");
if (foto) {
  const candidatas = ["assets/perfil.jpg", "assets/perfil.jpeg", "assets/perfil.png", "assets/perfil.webp"];
  const tentar = (indice) => {
    if (indice >= candidatas.length) return;
    const imagem = new Image();
    imagem.onload = () => {
      foto.src = candidatas[indice];
      foto.closest(".portrait-frame").classList.add("has-photo");
    };
    imagem.onerror = () => tentar(indice + 1);
    imagem.src = candidatas[indice];
  };
  tentar(0);
}

const menuBtn = document.querySelector(".menu-btn");
const menu = document.querySelector("#menu");
if (menuBtn && menu) {
  menuBtn.addEventListener("click", () => {
    const aberto = menu.classList.toggle("is-open");
    menuBtn.setAttribute("aria-expanded", aberto ? "true" : "false");
    menuBtn.querySelector(".sr").textContent = aberto ? "Fechar menu" : "Abrir menu";
  });
  menu.querySelectorAll("a, button").forEach((link) => {
    link.addEventListener("click", () => {
      menu.classList.remove("is-open");
      menuBtn.setAttribute("aria-expanded", "false");
    });
  });
}

const whats = document.querySelector("#whats");
if (whats) {
  const abrirWhats = () => whats.showModal();
  document.querySelectorAll("[data-open-whats]").forEach((botao) => {
    botao.addEventListener("click", abrirWhats);
  });
  whats.querySelector("[data-close-whats]").addEventListener("click", () => whats.close());
  whats.addEventListener("click", (evento) => {
    if (evento.target === whats) whats.close();
  });
}

const secoes = [...document.querySelectorAll("main section")];
const links = [...document.querySelectorAll("#menu a")];
if (secoes.length && links.length && "IntersectionObserver" in window) {
  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((link) => {
          const ativo = link.getAttribute("href") === `#${entry.target.id}`;
          if (ativo) link.setAttribute("aria-current", "true");
          else link.removeAttribute("aria-current");
        });
      });
    },
    { rootMargin: "-40% 0px -50% 0px", threshold: 0.01 }
  );
  secoes.forEach((secao) => spy.observe(secao));
}

const botoes = [...document.querySelectorAll(".filters button")];
const cards = [...document.querySelectorAll(".card")];
botoes.forEach((botao) => {
  botao.addEventListener("click", () => {
    const filtro = botao.dataset.filter;
    botoes.forEach((item) => item.setAttribute("aria-pressed", item === botao ? "true" : "false"));
    cards.forEach((card) => {
      const visivel = filtro === "todos" || card.dataset.cat === filtro;
      card.classList.toggle("is-hidden", !visivel);
    });
  });
});

const ficha = document.querySelector("#ficha");
const fichaCat = document.querySelector("#ficha-cat");
const fichaTitulo = document.querySelector("#ficha-titulo");
const fichaCorpo = document.querySelector("#ficha-corpo");
if (ficha && fichaCat && fichaTitulo && fichaCorpo) {
  const abrir = (card) => {
    const etiqueta = card.querySelector(".card-top span");
    const titulo = card.querySelector("h3");
    const mais = card.querySelector(".more");
    fichaCat.textContent = etiqueta ? etiqueta.textContent : "";
    fichaTitulo.textContent = titulo ? titulo.textContent : "";
    fichaCorpo.innerHTML = mais ? mais.innerHTML : "";
    ficha.showModal();
  };
  cards.forEach((card) => {
    card.querySelector(".open").addEventListener("click", () => abrir(card));
  });
  ficha.querySelector(".close").addEventListener("click", () => ficha.close());
  ficha.addEventListener("click", (evento) => {
    if (evento.target === ficha) ficha.close();
  });
}
