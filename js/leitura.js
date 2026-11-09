/* =====================================================
   PÁGINA DE LEITURA
   ===================================================== */

(function () {
    const pagina = document.getElementById("leitura");

    if (!pagina || typeof TEXTOS === "undefined") {
        return;
    }

    const slug = new URLSearchParams(window.location.search).get("texto");
    const indice = TEXTOS.findIndex(function (t) {
        return t.slug === slug;
    });

    /* Texto não encontrado */
    if (indice === -1) {
        document.title = "Texto não encontrado | Delírios";
        pagina.classList.add("leitura--vazia");

        const aviso = document.createElement("div");
        aviso.className = "leitura__aviso";

        const titulo = document.createElement("h1");
        titulo.textContent = "Texto não encontrado";

        const mensagem = document.createElement("p");
        mensagem.textContent =
            "Esse texto não existe ou mudou de endereço.";

        const voltar = document.createElement("a");
        voltar.className = "button";
        voltar.href = "index.html#publicacoes";
        voltar.textContent = "Ver publicações";

        aviso.append(titulo, mensagem, voltar);
        pagina.replaceChildren(aviso);
        return;
    }

    const texto = TEXTOS[indice];

    /* Título da aba e descrição */
    document.title = texto.titulo + " | Delírios";

    const descricao = document.querySelector('meta[name="description"]');
    if (descricao) {
        descricao.setAttribute("content", texto.trecho);
    }

    /* Cabeçalho do texto */
    document.getElementById("leitura-tipo").textContent = texto.tipo;
    document.getElementById("leitura-titulo").textContent = texto.titulo;
    document.getElementById("leitura-meta").textContent =
        "Leitura de " + texto.minutos + " min";

    /* Aviso para rascunhos */
    if (texto.tipo === "Rascunho") {
        document.getElementById("leitura-rascunho").hidden = false;
    }

    /* Corpo: cada estrofe vira um parágrafo, cada verso uma linha */
    const corpo = document.getElementById("leitura-corpo");

    texto.corpo.forEach(function (estrofe) {
        const paragrafo = document.createElement("p");
        paragrafo.className = "estrofe";

        estrofe.forEach(function (verso, posicao) {
            if (posicao > 0) {
                paragrafo.appendChild(document.createElement("br"));
            }
            paragrafo.appendChild(document.createTextNode(verso));
        });

        corpo.appendChild(paragrafo);
    });

    /* Navegação entre textos */
    const anterior = TEXTOS[indice - 1];
    const proximo = TEXTOS[indice + 1];

    function configurarLink(id, destino) {
        const link = document.getElementById(id);

        if (!destino) {
            link.hidden = true;
            return;
        }

        link.href = "texto.html?texto=" + encodeURIComponent(destino.slug);
        link.querySelector(".leitura-nav__titulo").textContent = destino.titulo;
    }

    configurarLink("leitura-anterior", anterior);
    configurarLink("leitura-proximo", proximo);
})();
