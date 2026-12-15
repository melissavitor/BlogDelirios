/* =====================================================
   LIVROS - VITRINE

   Lê LIVROS (js/dados-livros.js) e monta um cartão por livro.
   Sem imagem de capa, desenha uma capa provisória com CSS.
   ===================================================== */

(function () {
    const grade = document.getElementById("lista-livros");

    if (!grade || typeof LIVROS === "undefined") {
        return;
    }

    function el(tag, classe, texto) {
        const no = document.createElement(tag);
        if (classe) { no.className = classe; }
        if (texto !== undefined) { no.textContent = texto; }
        return no;
    }

    if (LIVROS.length === 0) {
        grade.appendChild(el("p", "vazio", "Os livros vão aparecer aqui em breve."));
        return;
    }

    LIVROS.forEach(function (livro, indice) {
        const cartao = el("article", "cartao livro");


        /* Capa */

        const vitrine = el("div", "livro__vitrine");

        if (livro.capa) {
            const imagem = el("img", "capa capa--imagem");
            imagem.src = livro.capa;
            imagem.alt = "Capa do livro " + livro.titulo;
            imagem.loading = "lazy";
            vitrine.appendChild(imagem);
        } else {
            const capa = el("div", "capa capa--" + (indice % 3 + 1));
            capa.setAttribute("aria-hidden", "true");
            capa.append(
                el("span", "capa__flor", "✿"),
                el("span", "capa__titulo", livro.titulo),
                el("span", "capa__autora", "Valéria Gomes")
            );
            vitrine.appendChild(capa);
        }


        /* Informações */

        const corpo = el("div", "livro__corpo");

        const selos = el("div", "livro__selos");
        selos.appendChild(el("span", "selo", livro.genero));
        if (livro.exemplo) { selos.appendChild(el("span", "selo selo--exemplo", "Exemplo")); }

        const titulo = el("h3", "", livro.titulo);
        const sinopse = el("p", "livro__sinopse", livro.sinopse);

        const formatos = el("ul", "livro__formatos");
        formatos.setAttribute("aria-label", "Formatos disponíveis");
        livro.formatos.forEach(function (formato) {
            formatos.appendChild(el("li", "", formato));
        });

        const preco = el("p", "livro__preco", livro.preco);


        /* Compra */

        const acoes = el("div", "livro__acoes");

        if (livro.linkAmazon) {
            const comprar = el("a", "button button--sm", "Comprar na Amazon");
            comprar.href = livro.linkAmazon;
            comprar.target = "_blank";
            comprar.rel = "noopener noreferrer";
            comprar.setAttribute("aria-label", "Comprar " + livro.titulo + " na Amazon (abre em nova aba)");
            acoes.appendChild(comprar);
        } else {
            acoes.appendChild(el("span", "livro__breve", "Em breve na Amazon"));
        }

        corpo.append(selos, titulo, sinopse, formatos, preco, acoes);
        cartao.append(vitrine, corpo);
        grade.appendChild(cartao);
    });
})();
