/* =====================================================
   VÍDEOS - PLAYER E LISTAGEM
   ===================================================== */

(function () {
    const FORMATO_ID = /^[\w-]{11}$/;

    function criarPlayer(video) {
        const caixa = document.createElement("div");
        caixa.className = "player";

        /* Sem ID válido: mostra um espaço reservado */
        if (!FORMATO_ID.test(video.youtubeId)) {
            caixa.classList.add("player--vazio");

            const aviso = document.createElement("span");
            aviso.className = "player__aviso";
            aviso.textContent = "Vídeo em breve";

            caixa.appendChild(aviso);
            return caixa;
        }

        const botao = document.createElement("button");
        botao.type = "button";
        botao.className = "player__botao";
        botao.setAttribute("aria-label", "Assistir: " + video.titulo);

        const capa = document.createElement("img");
        capa.className = "player__capa";
        capa.src = "https://i.ytimg.com/vi/" + video.youtubeId + "/hqdefault.jpg";
        capa.alt = "";
        capa.loading = "lazy";

        const icone = document.createElement("span");
        icone.className = "player__play";
        icone.setAttribute("aria-hidden", "true");

        botao.append(capa, icone);

        botao.addEventListener("click", function () {
            const quadro = document.createElement("iframe");

            quadro.src =
                "https://www.youtube-nocookie.com/embed/" +
                video.youtubeId +
                "?autoplay=1&rel=0";

            quadro.title = video.titulo;
            quadro.allow =
                "accelerometer; autoplay; encrypted-media; picture-in-picture";
            quadro.allowFullscreen = true;

            caixa.replaceChildren(quadro);
        });

        caixa.appendChild(botao);
        return caixa;
    }

    function criarLegenda(video) {
        const legenda = document.createElement("div");
        legenda.className = "video-legenda";

        const categoria = document.createElement("span");
        categoria.className = "video-legenda__categoria";
        categoria.textContent = video.categoria;

        const titulo = document.createElement("h3");
        titulo.textContent = video.titulo;

        legenda.append(categoria, titulo);

        if (video.descricao) {
            const descricao = document.createElement("p");
            descricao.textContent = video.descricao;
            legenda.appendChild(descricao);
        }

        return legenda;
    }

    if (typeof VIDEOS === "undefined" || VIDEOS.length === 0) {
        return;
    }

    /* Home: vídeo em destaque */
    const destaque = document.getElementById("video-destaque");

    if (destaque) {
        const video = VIDEOS[0];
        destaque.append(criarPlayer(video), criarLegenda(video));
    }

    /* Página de vídeos: todos em grade */
    const lista = document.getElementById("lista-videos");

    if (lista) {
        VIDEOS.forEach(function (video) {
            const card = document.createElement("article");
            card.className = "video-card";
            card.append(criarPlayer(video), criarLegenda(video));
            lista.appendChild(card);
        });
    }
})();
