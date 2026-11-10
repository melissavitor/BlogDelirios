
/* =====================================================
   BLOG DELÍRIOS - CARROSSEL DA PÁGINA SOBRE
   ===================================================== */

document.addEventListener("DOMContentLoaded", function () {

    const carrossel = document.getElementById("poesias-carrossel");
    const trilho = document.getElementById("poesias-trilho");
    const indicadoresArea = document.getElementById("poesias-indicadores");

    if (!carrossel || !trilho) {
        return;
    }

    const cartoes = Array.from(trilho.children);

    let indiceAtual = 0;
    let intervalo = null;

    const tempoTroca = 4000;


    // Define quantos cartões aparecem na tela
    function quantidadeVisivel() {

        if (window.innerWidth <= 480) {
            return 1;
        }

        if (window.innerWidth <= 760) {
            return 2;
        }

        return 3;
    }


    // Cria os indicadores
    function criarIndicadores() {

        indicadoresArea.innerHTML = "";

        const totalIndicadores = Math.max(
            1,
            cartoes.length - quantidadeVisivel() + 1
        );

        for (let i = 0; i < totalIndicadores; i++) {

            const indicador = document.createElement("span");

            indicador.classList.add("poesias__indicador");

            if (i === indiceAtual) {
                indicador.classList.add("ativo");
            }

            indicadoresArea.appendChild(indicador);

        }

    }


    // Atualiza a posição do carrossel
    function atualizarCarrossel() {

        const primeiroCartao = cartoes[0];

        const larguraCartao = primeiroCartao.getBoundingClientRect().width;

        const estiloTrilho = getComputedStyle(trilho);

        const espaco = parseFloat(estiloTrilho.gap) || 0;

        const deslocamento = (larguraCartao + espaco) * indiceAtual;

        trilho.style.transform = `translateX(-${deslocamento}px)`;


        // Atualiza os indicadores
        const indicadores = document.querySelectorAll(
            ".poesias__indicador"
        );

        indicadores.forEach((indicador, indice) => {

            indicador.classList.toggle(
                "ativo",
                indice === indiceAtual
            );

        });

    }


    // Avança automaticamente
    function proximoCartao() {

        const limite = Math.max(
            0,
            cartoes.length - quantidadeVisivel()
        );

        indiceAtual++;

        if (indiceAtual > limite) {
            indiceAtual = 0;
        }

        atualizarCarrossel();

    }


    // Inicia a reprodução automática
    function iniciarCarrossel() {

        if (intervalo) {
            clearInterval(intervalo);
        }

        intervalo = setInterval(
            proximoCartao,
            tempoTroca
        );

    }


    // Reinicia quando a tela muda de tamanho
    function ajustarCarrossel() {

        const limite = Math.max(
            0,
            cartoes.length - quantidadeVisivel()
        );

        if (indiceAtual > limite) {
            indiceAtual = 0;
        }

        criarIndicadores();
        atualizarCarrossel();

    }


    // Inicialização
    ajustarCarrossel();

    iniciarCarrossel();


    // Ajusta ao redimensionar a janela
    window.addEventListener("resize", ajustarCarrossel);


    // Evita manter o intervalo rodando em outra aba
    document.addEventListener("visibilitychange", function () {

        if (document.hidden) {

            clearInterval(intervalo);
            intervalo = null;

        } else {

            iniciarCarrossel();

        }

    });

});
