/* =====================================================
   CONTATO - CANAIS E FORMULÁRIO

   Sprint 2 (protótipo): ainda não existe servidor. Ao enviar,
   o site abre o aplicativo de e-mail da pessoa com a mensagem
   pronta, endereçada ao e-mail de js/dados-contato.js.
   Na Sprint 3 o envio passa a ir para o back-end.
   ===================================================== */

(function () {
    const MIN = 10;
    const MAX = 1000;

    function el(tag, classe, texto) {
        const no = document.createElement(tag);
        if (classe) { no.className = classe; }
        if (texto !== undefined) { no.textContent = texto; }
        return no;
    }


    /* ---------- canais (e-mail e redes) ---------- */

    const canais = document.getElementById("lista-canais");

    if (canais && typeof CONTATO !== "undefined") {
        function canal(rotulo, texto, url) {
            const item = el("li", "canal");
            item.appendChild(el("span", "canal__rotulo", rotulo));

            if (url) {
                const link = el("a", "canal__link", texto);
                link.href = url;
                if (url.indexOf("http") === 0) {
                    link.target = "_blank";
                    link.rel = "noopener noreferrer";
                }
                item.appendChild(link);
            } else {
                item.appendChild(el("span", "canal__link", texto));
            }

            return item;
        }

        if (CONTATO.email) {
            canais.appendChild(canal("E-mail", CONTATO.email, "mailto:" + CONTATO.email));
        }

        CONTATO.redes.forEach(function (rede) {
            if (rede.url) {
                canais.appendChild(canal(rede.nome, rede.usuario, rede.url));
            }
        });

        if (CONTATO.exemplo) {
            const aviso = document.getElementById("aviso-exemplo");
            if (aviso) { aviso.hidden = false; }
        }
    }


    /* ---------- formulário ---------- */

    const form = document.getElementById("form-contato");

    if (!form) {
        return;
    }

    /* ?assunto=parceria já deixa o assunto escolhido */
    const assuntoUrl = new URLSearchParams(window.location.search).get("assunto");

    if (assuntoUrl) {
        const opcao = form.elements["assunto"].querySelector('option[value="' + assuntoUrl + '"]');
        if (opcao) { form.elements["assunto"].value = assuntoUrl; }
    }

    const campoMensagem = form.elements["mensagem"];
    const contador = document.getElementById("contador-mensagem");
    const retorno = document.getElementById("retorno-contato");

    function atualizarContador() {
        contador.textContent = campoMensagem.value.length + " / " + MAX;
    }

    campoMensagem.addEventListener("input", atualizarContador);
    atualizarContador();

    function marcar(nome, mensagem) {
        const campo = form.elements[nome].closest(".campo") || form.elements[nome].closest(".consentimento");
        const aviso = campo.querySelector(".campo__erro");

        if (mensagem) {
            campo.setAttribute("data-invalido", "");
        } else {
            campo.removeAttribute("data-invalido");
        }

        if (aviso) { aviso.textContent = mensagem; }
        return !mensagem;
    }

    function validar() {
        const nome = form.elements["nome"].value.trim();
        const email = form.elements["email"].value.trim();
        const assunto = form.elements["assunto"].value;
        const mensagem = form.elements["mensagem"].value.trim();

        const resultados = [
            marcar("nome", nome.length < 2 ? "Escreva o seu nome." : ""),
            marcar("email",
                !email ? "Informe um e-mail para podermos responder." :
                !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? "Esse e-mail parece incompleto." : ""),
            marcar("assunto", assunto ? "" : "Escolha um assunto."),
            marcar("mensagem",
                mensagem.length < MIN ? "Escreva pelo menos " + MIN + " caracteres." :
                mensagem.length > MAX ? "O limite é de " + MAX + " caracteres." : ""),
            marcar("consentimento",
                form.elements["consentimento"].checked ? "" : "Para enviar, é preciso concordar com o uso dos dados.")
        ];

        return resultados.every(Boolean);
    }

    form.addEventListener("submit", function (evento) {
        evento.preventDefault();

        /* Campo-armadilha: robôs preenchem, pessoas não */
        if (form.elements["site"].value) { return; }

        retorno.hidden = true;

        if (!validar()) {
            retorno.className = "alerta alerta--erro";
            retorno.replaceChildren(el("strong", "", "Confira os campos em destaque."));
            retorno.hidden = false;
            const primeiro = form.querySelector("[data-invalido] input, [data-invalido] select, [data-invalido] textarea");
            if (primeiro) { primeiro.focus(); }
            return;
        }

        const nome = form.elements["nome"].value.trim();
        const email = form.elements["email"].value.trim();
        const assuntoSelect = form.elements["assunto"];
        const assunto = assuntoSelect.options[assuntoSelect.selectedIndex].text;
        const mensagem = form.elements["mensagem"].value.trim();

        const corpo = mensagem + "\n\n" + nome + "\n" + email;
        const destino = (typeof CONTATO !== "undefined" && CONTATO.email) ? CONTATO.email : "";

        retorno.className = "alerta alerta--sucesso";
        retorno.replaceChildren(
            el("strong", "", "Quase lá! "),
            document.createTextNode("Abrimos o seu aplicativo de e-mail com a mensagem pronta. É só enviar. "
                + "Se nada abriu, escreva para " + destino + ".")
        );
        retorno.hidden = false;

        window.location.href = "mailto:" + destino
            + "?subject=" + encodeURIComponent("[Site] " + assunto + " - " + nome)
            + "&body=" + encodeURIComponent(corpo);
    });
})();
