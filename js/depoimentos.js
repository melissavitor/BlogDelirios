/* =====================================================
   DEPOIMENTOS - LISTA PÚBLICA E FORMULÁRIO

   Sprint 2 (protótipo): ainda não existe servidor. O envio fica
   guardado só neste navegador (localStorage) para demonstrar o
   fluxo "visitante envia -> autora aprova no painel -> aparece".
   Na Sprint 3 o envio passa a ir para o back-end.
   ===================================================== */

(function () {
    const CHAVE = "delirios.depoimentos";

    function el(tag, classe, texto) {
        const no = document.createElement(tag);
        if (classe) { no.className = classe; }
        if (texto !== undefined) { no.textContent = texto; }
        return no;
    }

    function lerFila() {
        try {
            const lista = JSON.parse(localStorage.getItem(CHAVE) || "[]");
            return Array.isArray(lista) ? lista : [];
        } catch (erro) {
            return [];
        }
    }

    function salvarFila(lista) {
        try {
            localStorage.setItem(CHAVE, JSON.stringify(lista));
            return true;
        } catch (erro) {
            return false;
        }
    }


    /* ---------- lista pública ---------- */

    const grade = document.getElementById("lista-depoimentos");

    if (grade) {
        const publicos = [];

        if (typeof DEPOIMENTOS !== "undefined") {
            DEPOIMENTOS.forEach(function (d) {
                if (d.aprovado) { publicos.push(d); }
            });
        }

        lerFila().forEach(function (d) {
            if (d.status === "aprovado") { publicos.push(d); }
        });

        if (publicos.length === 0) {
            grade.appendChild(el("p", "vazio", "Os primeiros depoimentos aparecem aqui. Que tal escrever o seu?"));
        }

        publicos.forEach(function (d) {
            const card = el("blockquote", "cartao depoimento");

            card.appendChild(el("span", "depoimento__aspas", "“"));
            card.appendChild(el("p", "depoimento__texto", d.texto));

            const rodape = el("footer", "depoimento__rodape");
            rodape.appendChild(el("strong", "", d.nome));
            rodape.appendChild(el("span", "", d.relacao));
            if (d.exemplo) { rodape.appendChild(el("span", "selo selo--exemplo", "Exemplo")); }

            card.appendChild(rodape);
            grade.appendChild(card);
        });
    }


    /* ---------- formulário ---------- */

    const form = document.getElementById("form-depoimento");

    if (!form) {
        return;
    }

    const MIN = 20;
    const MAX = 600;

    const campoTexto = form.elements["texto"];
    const contador = document.getElementById("contador-texto");
    const retorno = document.getElementById("retorno-depoimento");

    function atualizarContador() {
        contador.textContent = campoTexto.value.length + " / " + MAX;
    }

    campoTexto.addEventListener("input", atualizarContador);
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
        const relacao = form.elements["relacao"].value;
        const texto = form.elements["texto"].value.trim();
        const email = form.elements["email"].value.trim();

        const resultados = [
            marcar("nome", nome.length < 2 ? "Escreva seu nome ou como quer ser identificada." : ""),
            marcar("relacao", relacao ? "" : "Escolha uma opção."),
            marcar("texto",
                texto.length < MIN ? "Escreva pelo menos " + MIN + " caracteres." :
                texto.length > MAX ? "O limite é de " + MAX + " caracteres." : ""),
            marcar("email",
                email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? "Esse e-mail parece incompleto." : ""),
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

        const fila = lerFila();

        fila.push({
            id: "d" + Date.now(),
            nome: form.elements["nome"].value.trim(),
            relacao: form.elements["relacao"].value,
            texto: form.elements["texto"].value.trim(),
            email: form.elements["email"].value.trim(),
            consentimento: new Date().toISOString(),
            status: "pendente"
        });

        const salvou = salvarFila(fila);

        retorno.className = salvou ? "alerta alerta--sucesso" : "alerta alerta--erro";
        retorno.replaceChildren(
            el("strong", "", salvou ? "Obrigada! Seu depoimento foi enviado." : "Não foi possível enviar agora."),
            document.createTextNode(salvou
                ? " Ele só aparece no site depois que a Valéria aprovar."
                : " Tente novamente em instantes.")
        );
        retorno.hidden = false;

        if (salvou) {
            form.reset();
            atualizarContador();
        }
    });
})();
