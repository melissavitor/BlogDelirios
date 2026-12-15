/* =====================================================
   PAINEL DA AUTORA - PROTÓTIPO DA SPRINT 2

   - Abas.
   - Geradores: transformam o formulário em código JavaScript
     para colar em js/dados.js ou js/dados-eventos.js.
   - Moderação: lê os depoimentos guardados neste navegador
     por js/depoimentos.js (mesma chave).
   ===================================================== */

(function () {
    const CHAVE = "delirios.depoimentos";

    function el(tag, classe, texto) {
        const no = document.createElement(tag);
        if (classe) { no.className = classe; }
        if (texto !== undefined) { no.textContent = texto; }
        return no;
    }


    /* ---------- abas ---------- */

    const abas = Array.prototype.slice.call(document.querySelectorAll('[role="tab"]'));

    function abrirAba(aba) {
        abas.forEach(function (a) {
            const ativa = a === aba;
            a.setAttribute("aria-selected", String(ativa));
            a.tabIndex = ativa ? 0 : -1;
            document.getElementById(a.getAttribute("aria-controls")).hidden = !ativa;
        });
    }

    abas.forEach(function (aba, i) {
        aba.addEventListener("click", function () { abrirAba(aba); });

        aba.addEventListener("keydown", function (ev) {
            let alvo = null;
            if (ev.key === "ArrowRight") { alvo = abas[(i + 1) % abas.length]; }
            if (ev.key === "ArrowLeft") { alvo = abas[(i - 1 + abas.length) % abas.length]; }
            if (alvo) { ev.preventDefault(); abrirAba(alvo); alvo.focus(); }
        });
    });


    /* ---------- utilitários dos geradores ---------- */

    function slugify(texto) {
        return texto
            .normalize("NFD")
            .replace(/[̀-ͯ]/g, "")
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/^-+|-+$/g, "");
    }

    function idYoutube(link) {
        const texto = link.trim();
        const padroes = [
            /[?&]v=([\w-]{11})/,
            /youtu\.be\/([\w-]{11})/,
            /youtube(?:-nocookie)?\.com\/(?:embed|shorts|live)\/([\w-]{11})/,
            /^([\w-]{11})$/
        ];

        for (let i = 0; i < padroes.length; i++) {
            const achado = padroes[i].exec(texto);
            if (achado) { return achado[1]; }
        }
        return null;
    }

    function paragrafos(texto) {
        return texto.trim().split(/\n\s*\n/).map(function (p) {
            return p.replace(/\s*\n\s*/g, " ").trim();
        });
    }

    function estrofes(texto) {
        return texto.trim().split(/\n\s*\n/).map(function (bloco) {
            return bloco.split("\n").map(function (v) { return v.trim(); }).filter(Boolean);
        });
    }

    function paraCodigo(objeto) {
        /* Listas de frases ficam numa linha só, como no dados.js */
        return JSON.stringify(objeto, null, 4).replace(
            /\[\s+("(?:[^"\\]|\\.)*"(?:,\s+"(?:[^"\\]|\\.)*")*)\s+\]/g,
            function (_, itens) { return "[" + itens.replace(/,\s+/g, ", ") + "]"; }
        );
    }

    const geradores = {
        texto: function (f) {
            const titulo = f.titulo.value.trim();
            return {
                slug: slugify(titulo),
                titulo: titulo,
                tipo: f.tipo.value,
                minutos: Number(f.minutos.value),
                trecho: f.trecho.value.trim(),
                corpo: estrofes(f.corpo.value)
            };
        },

        video: function (f, erro) {
            const id = idYoutube(f.link.value);

            if (!id) {
                erro.textContent = "Não encontrei o código do vídeo nesse link. Use o endereço completo do YouTube.";
                erro.hidden = false;
                return null;
            }

            erro.hidden = true;

            return {
                titulo: f.titulo.value.trim(),
                categoria: f.categoria.value.trim(),
                descricao: f.descricao.value.trim(),
                youtubeId: id
            };
        },

        evento: function (f) {
            const titulo = f.titulo.value.trim();
            return {
                slug: slugify(titulo),
                titulo: titulo,
                tipo: f.tipo.value,
                data: f.data.value,
                horario: f.horario.value.trim(),
                local: f.local.value.trim(),
                entrada: f.entrada.value.trim(),
                resumo: f.resumo.value.trim(),
                descricao: paragrafos(f.descricao.value),
                link: f.link.value.trim(),
                fotos: []
            };
        }
    };

    document.querySelectorAll("form[data-gerador]").forEach(function (form) {
        const saida = form.parentElement.querySelector(".admin__saida");
        const erro = form.querySelector("[data-erro]");

        form.addEventListener("submit", function (ev) {
            ev.preventDefault();

            if (!form.reportValidity()) { return; }

            const objeto = geradores[form.dataset.gerador](form, erro);
            if (!objeto) { return; }

            saida.querySelector("pre code").textContent = paraCodigo(objeto);
            saida.querySelector(".admin__copiado").textContent = "";
            saida.hidden = false;
            saida.scrollIntoView({ behavior: "smooth", block: "nearest" });
        });
    });

    document.querySelectorAll("[data-copiar]").forEach(function (botao) {
        botao.addEventListener("click", function () {
            const saida = botao.closest(".admin__saida");
            const codigo = saida.querySelector("pre code");
            const aviso = saida.querySelector(".admin__copiado");

            function ok() { aviso.textContent = "Copiado!"; }

            function selecionar() {
                const faixa = document.createRange();
                faixa.selectNodeContents(codigo);
                const selecao = window.getSelection();
                selecao.removeAllRanges();
                selecao.addRange(faixa);
                aviso.textContent = "Selecionado: use Ctrl+C.";
            }

            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(codigo.textContent).then(ok, selecionar);
            } else {
                selecionar();
            }
        });
    });


    /* ---------- moderação de depoimentos ---------- */

    const fila = document.getElementById("fila-depoimentos");
    const contagem = document.getElementById("contagem-pendentes");

    function ler() {
        try {
            const lista = JSON.parse(localStorage.getItem(CHAVE) || "[]");
            return Array.isArray(lista) ? lista : [];
        } catch (erro) {
            return [];
        }
    }

    function gravar(lista) {
        try { localStorage.setItem(CHAVE, JSON.stringify(lista)); } catch (erro) { /* sem armazenamento */ }
    }

    function mudar(id, acao) {
        let lista = ler();

        if (acao === "excluir") {
            lista = lista.filter(function (d) { return d.id !== id; });
        } else {
            lista.forEach(function (d) {
                if (d.id === id) { d.status = acao === "aprovar" ? "aprovado" : "recusado"; }
            });
        }

        gravar(lista);
        desenharFila();
    }

    function botao(rotulo, classe, acao, id) {
        const b = el("button", "button button--sm " + classe, rotulo);
        b.type = "button";
        b.addEventListener("click", function () { mudar(id, acao); });
        return b;
    }

    function desenharFila() {
        const lista = ler();
        const pendentes = lista.filter(function (d) { return d.status === "pendente"; }).length;

        contagem.textContent = String(pendentes);
        contagem.hidden = pendentes === 0;

        fila.replaceChildren();

        if (lista.length === 0) {
            fila.appendChild(el("p", "vazio", "Nenhum depoimento recebido neste navegador ainda."));
            return;
        }

        lista.slice().reverse().forEach(function (d) {
            const item = el("article", "fila-item");

            const topo = el("div", "fila-item__topo");
            topo.appendChild(el("strong", "", d.nome));
            topo.appendChild(el("span", "", d.relacao));

            const rotulos = { pendente: "Aguardando", aprovado: "Aprovado", recusado: "Recusado" };
            topo.appendChild(el("span", "selo" + (d.status === "aprovado" ? " selo--ok" : ""), rotulos[d.status] || d.status));

            if (d.email) { topo.appendChild(el("span", "", d.email)); }

            const acoes = el("div", "fila-item__acoes");
            if (d.status !== "aprovado") { acoes.appendChild(botao("Aprovar", "", "aprovar", d.id)); }
            if (d.status !== "recusado") { acoes.appendChild(botao("Recusar", "button--outline", "recusar", d.id)); }
            acoes.appendChild(botao("Excluir", "button--outline", "excluir", d.id));

            item.append(topo, el("p", "fila-item__texto", "“" + d.texto + "”"), acoes);
            fila.appendChild(item);
        });
    }

    desenharFila();
})();
