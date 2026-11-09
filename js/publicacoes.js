/* =====================================================
   PUBLICAÇÕES - CARDS DA HOME
   ===================================================== */

(function () {
    const lista = document.getElementById("lista-textos");

    if (!lista || typeof TEXTOS === "undefined") {
        return;
    }

    TEXTOS.forEach(function (texto, indice) {
        const card = document.createElement("article");
        card.className = "content-card poesia-card";

        const numero = document.createElement("span");
        numero.className = "poesia-card__numero";
        numero.textContent = String(indice + 1).padStart(2, "0");

        const titulo = document.createElement("h3");
        titulo.textContent = texto.titulo;

        const trecho = document.createElement("p");
        trecho.className = "poesia-card__trecho";
        trecho.textContent = "“" + texto.trecho + "”";

        const rodape = document.createElement("div");
        rodape.className = "poesia-card__rodape";

        const meta = document.createElement("span");
        meta.className = "poesia-card__meta";
        meta.textContent = texto.tipo + " • " + texto.minutos + " min";

        const link = document.createElement("a");
        link.className = "poesia-card__link";
        link.href = "texto.html?texto=" + encodeURIComponent(texto.slug);
        link.textContent = "Ler texto";
        link.setAttribute("aria-label", "Ler o texto " + texto.titulo);

        rodape.append(meta, link);
        card.append(numero, titulo, trecho, rodape);
        lista.appendChild(card);
    });
})();
