/* =====================================================
   EVENTOS - LISTA, HISTÓRICO, GALERIA E DETALHE
   Lê js/dados-eventos.js. Usado por eventos.html e evento.html.
   ===================================================== */

(function () {
    if (typeof EVENTOS === "undefined") {
        return;
    }

    /* ---------- utilitários ---------- */

    function el(tag, classe, texto) {
        const no = document.createElement(tag);
        if (classe) { no.className = classe; }
        if (texto !== undefined) { no.textContent = texto; }
        return no;
    }

    function paraData(iso) {
        const p = iso.split("-");
        return new Date(Number(p[0]), Number(p[1]) - 1, Number(p[2]));
    }

    const hoje = new Date();
    hoje.setHours(0, 0, 0, 0);

    EVENTOS.forEach(function (e) {
        e.dataObj = paraData(e.data);
        e.passado = e.dataObj < hoje;
    });

    function mesCurto(d) {
        return d.toLocaleDateString("pt-BR", { month: "short" }).replace(".", "");
    }

    function dataLonga(d) {
        return d.toLocaleDateString("pt-BR", {
            weekday: "long", day: "numeric", month: "long", year: "numeric"
        });
    }

    function linkEvento(e) {
        return "evento.html?evento=" + encodeURIComponent(e.slug);
    }

    function selos(e) {
        const caixa = el("div", "evento-selos");
        caixa.appendChild(el("span", "selo", e.tipo));
        if (e.exemplo) { caixa.appendChild(el("span", "selo selo--exemplo", "Exemplo")); }
        return caixa;
    }

    /* ---------- lightbox (fotos reais) ---------- */

    const lightbox = document.getElementById("lightbox");

    function abrirFoto(foto) {
        if (!lightbox || typeof lightbox.showModal !== "function") { return; }
        lightbox.querySelector("img").src = foto.src;
        lightbox.querySelector("img").alt = foto.legenda || "";
        lightbox.querySelector("figcaption").textContent = foto.legenda || "";
        lightbox.showModal();
    }

    if (lightbox) {
        lightbox.querySelector(".lightbox__fechar").addEventListener("click", function () {
            lightbox.close();
        });
        lightbox.addEventListener("click", function (ev) {
            if (ev.target === lightbox) { lightbox.close(); }
        });
    }

    /* ---------- peças de tela ---------- */

    function criarFoto(foto, evento, comLegendaEvento) {
        const fig = el("figure", "galeria__item");

        if (foto.src) {
            const botao = el("button", "galeria__botao");
            botao.type = "button";
            botao.setAttribute("aria-label", "Ampliar foto: " + (foto.legenda || evento.titulo));

            const img = el("img");
            img.src = foto.src;
            img.alt = foto.legenda || evento.titulo;
            img.loading = "lazy";

            botao.appendChild(img);
            botao.addEventListener("click", function () { abrirFoto(foto); });
            fig.appendChild(botao);
        } else {
            const vazio = el("div", "galeria__vazio");
            vazio.setAttribute("role", "img");
            vazio.setAttribute("aria-label", "Foto em breve");
            vazio.appendChild(el("span", "galeria__flor", "✿"));
            vazio.appendChild(el("span", "galeria__aviso", "Foto em breve"));
            fig.appendChild(vazio);
        }

        const legenda = comLegendaEvento
            ? evento.titulo + (foto.legenda ? " · " + foto.legenda : "")
            : foto.legenda;

        if (legenda) {
            fig.appendChild(el("figcaption", "", legenda));
        }
        return fig;
    }

    function cartaoProximo(e) {
        const card = el("article", "cartao cartao--link evento-card");

        const data = el("div", "evento-card__data");
        data.setAttribute("aria-hidden", "true");
        data.append(
            el("span", "evento-card__dia", String(e.dataObj.getDate()).padStart(2, "0")),
            el("span", "evento-card__mes", mesCurto(e.dataObj))
        );

        const corpo = el("div", "evento-card__corpo");
        const titulo = el("h3", "", e.titulo);
        const meta = el("p", "evento-card__meta", dataLonga(e.dataObj) + " • " + e.horario + " • " + e.local);
        const resumo = el("p", "evento-card__resumo", e.resumo);

        const link = el("a", "cartao__link evento-card__link", "Ver detalhes");
        link.href = linkEvento(e);
        link.setAttribute("aria-label", "Ver detalhes: " + e.titulo);

        corpo.append(selos(e), titulo, meta, resumo, link);
        card.append(data, corpo);
        return card;
    }

    /* ---------- eventos.html ---------- */

    const listaProximos = document.getElementById("lista-proximos");

    if (listaProximos) {
        const proximos = EVENTOS
            .filter(function (e) { return !e.passado; })
            .sort(function (a, b) { return a.dataObj - b.dataObj; });

        if (proximos.length === 0) {
            listaProximos.appendChild(el(
                "p", "vazio",
                "Ainda não há eventos marcados. Assine a newsletter ou siga as redes para saber dos próximos encontros."
            ));
        } else {
            proximos.forEach(function (e) { listaProximos.appendChild(cartaoProximo(e)); });
        }
    }

    const listaHistorico = document.getElementById("lista-historico");

    if (listaHistorico) {
        const passados = EVENTOS
            .filter(function (e) { return e.passado; })
            .sort(function (a, b) { return b.dataObj - a.dataObj; });

        if (passados.length === 0) {
            listaHistorico.appendChild(el("p", "vazio", "O histórico aparece aqui depois do primeiro evento."));
        }

        let anoAtual = null;
        let grupo = null;

        passados.forEach(function (e) {
            const ano = e.dataObj.getFullYear();

            if (ano !== anoAtual) {
                anoAtual = ano;
                const bloco = el("section", "historico__ano");
                bloco.appendChild(el("h3", "", String(ano)));
                grupo = el("ol", "historico__lista");
                bloco.appendChild(grupo);
                listaHistorico.appendChild(bloco);
            }

            const item = el("li", "historico__item");
            const data = el("span", "historico__data",
                String(e.dataObj.getDate()).padStart(2, "0") + " " + mesCurto(e.dataObj));

            const texto = el("div", "historico__texto");
            const titulo = el("a", "historico__titulo", e.titulo);
            titulo.href = linkEvento(e);
            const detalhe = el("span", "historico__detalhe", e.tipo + " • " + e.local);
            texto.append(titulo, detalhe);

            const fotos = el("span", "historico__fotos",
                e.fotos.length === 0 ? "Sem fotos ainda" : e.fotos.length + (e.fotos.length === 1 ? " foto" : " fotos"));

            item.append(data, texto, fotos);
            grupo.appendChild(item);
        });
    }

    const galeriaGeral = document.getElementById("galeria-geral");

    if (galeriaGeral) {
        const todas = [];

        EVENTOS
            .filter(function (e) { return e.passado; })
            .sort(function (a, b) { return b.dataObj - a.dataObj; })
            .forEach(function (e) {
                e.fotos.forEach(function (f) { todas.push({ foto: f, evento: e }); });
            });

        if (todas.length === 0) {
            galeriaGeral.appendChild(el("p", "vazio", "As fotos dos saraus vão aparecer aqui."));
        }

        todas.slice(0, 8).forEach(function (par) {
            galeriaGeral.appendChild(criarFoto(par.foto, par.evento, true));
        });
    }

    /* ---------- evento.html ---------- */

    const pagina = document.getElementById("evento-detalhe");

    if (!pagina) {
        return;
    }

    const slug = new URLSearchParams(window.location.search).get("evento");
    const e = EVENTOS.find(function (x) { return x.slug === slug; });

    if (!e) {
        document.title = "Evento não encontrado | Blog Dêlírios";

        const aviso = el("div", "evento-vazio");
        const titulo = el("h1", "", "Evento não encontrado");
        const msg = el("p", "", "Esse evento não existe ou mudou de endereço.");
        const voltar = el("a", "button", "Ver todos os eventos");
        voltar.href = "eventos.html";
        aviso.append(titulo, msg, voltar);
        pagina.replaceChildren(aviso);
        return;
    }

    document.title = e.titulo + " | Blog Dêlírios";
    const metaDescricao = document.querySelector('meta[name="description"]');
    if (metaDescricao) { metaDescricao.setAttribute("content", e.resumo); }

    document.getElementById("evento-tipo").textContent =
        e.tipo + (e.passado ? " • Evento realizado" : " • Próximo evento");
    document.getElementById("evento-titulo").textContent = e.titulo;

    const fatos = document.getElementById("evento-fatos");
    [
        ["Data", dataLonga(e.dataObj)],
        ["Horário", e.horario],
        ["Local", e.local],
        ["Entrada", e.entrada]
    ].forEach(function (par) {
        if (!par[1]) { return; }
        const bloco = el("div", "evento-fatos__item");
        bloco.append(el("dt", "", par[0]), el("dd", "", par[1]));
        fatos.appendChild(bloco);
    });

    const texto = document.getElementById("evento-texto");
    e.descricao.forEach(function (p) { texto.appendChild(el("p", "", p)); });

    /* Botões: só aparecem quando fazem sentido */
    const acoes = document.getElementById("evento-acoes");

    if (e.passado) {
        document.getElementById("evento-passado").hidden = false;
    } else {
        const participar = el("a", "button", e.link ? "Quero participar" : "Quero saber mais");
        participar.href = e.link || "participar.html";
        if (e.link) {
            participar.target = "_blank";
            participar.rel = "noopener noreferrer";
        }
        acoes.appendChild(participar);

        const agenda = el("button", "button button--outline", "Adicionar ao calendário");
        agenda.type = "button";
        agenda.addEventListener("click", function () { baixarAgenda(e); });
        acoes.appendChild(agenda);
    }

    /* Galeria do evento realizado */
    const galeria = document.getElementById("evento-galeria");

    if (e.passado) {
        galeria.hidden = false;
        const grade = galeria.querySelector(".galeria");

        if (e.fotos.length === 0) {
            grade.replaceWith(el("p", "vazio", "As fotos deste evento ainda não foram adicionadas."));
        } else {
            e.fotos.forEach(function (f) { grade.appendChild(criarFoto(f, e, false)); });
        }
    }

    /* Arquivo .ics: abre no Google Agenda, Outlook ou celular */
    function baixarAgenda(ev) {
        const t = /(\d{1,2})\s*(?:h|:)\s*(\d{2})?/.exec(ev.horario || "");
        const d = ev.dataObj;
        const dois = function (n) { return String(n).padStart(2, "0"); };
        const dia = d.getFullYear() + dois(d.getMonth() + 1) + dois(d.getDate());

        let inicio, fim;
        if (t) {
            const h = Number(t[1]);
            const m = Number(t[2] || 0);
            inicio = "DTSTART:" + dia + "T" + dois(h) + dois(m) + "00";
            fim = "DTEND:" + dia + "T" + dois(Math.min(h + 2, 23)) + dois(m) + "00";
        } else {
            inicio = "DTSTART;VALUE=DATE:" + dia;
            fim = "DTEND;VALUE=DATE:" + dia;
        }

        const limpar = function (s) { return String(s).replace(/([,;\\])/g, "\\$1").replace(/\n/g, "\\n"); };

        const linhas = [
            "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Blog Delirios//PT-BR",
            "BEGIN:VEVENT",
            "UID:" + ev.slug + "@blog-delirios",
            inicio, fim,
            "SUMMARY:" + limpar(ev.titulo),
            "LOCATION:" + limpar(ev.local),
            "DESCRIPTION:" + limpar(ev.resumo),
            "END:VEVENT", "END:VCALENDAR"
        ];

        const arquivo = new Blob([linhas.join("\r\n")], { type: "text/calendar;charset=utf-8" });
        const url = URL.createObjectURL(arquivo);
        const a = document.createElement("a");
        a.href = url;
        a.download = ev.slug + ".ics";
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(url);
    }
})();
