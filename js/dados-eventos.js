/* =====================================================
   BLOG DELÍRIOS - EVENTOS E SARAUS (TEMPORÁRIO)

   Para cadastrar um evento, copie um bloco e troque os campos.
   - data: AAAA-MM-DD. A página decide sozinha se o evento é
     "próximo" ou "realizado" comparando com a data de hoje.
   - slug: nome do evento no endereço (evento.html?evento=slug).
     Sem acento, sem espaço, único.
   - descricao: cada item da lista vira um parágrafo.
   - fotos: preencha src com o caminho da imagem
     (ex.: "assets/images/sarau-agosto-1.jpg") e legenda. Com src
     vazio, a galeria mostra um espaço "Foto em breve".
   - exemplo: true mostra a etiqueta "Exemplo". Apague essa linha
     quando o evento for real.
   ===================================================== */

const EVENTOS = [
    {
        slug: "sarau-delirios-de-verao",
        titulo: "Sarau Dêlírios de Verão",
        tipo: "Sarau",
        data: "2027-01-24",
        horario: "16h",
        local: "Local a confirmar",
        entrada: "Gratuita",
        resumo: "Uma tarde de poesia em voz alta, microfone aberto e conversa.",
        descricao: [
            "Uma tarde para ler, ouvir e partilhar palavras. Quem quiser pode levar um texto próprio ou de outra autora e ocupar o microfone aberto.",
            "[Descrição completa a ser inserida pela autora.]"
        ],
        link: "",
        fotos: [],
        exemplo: true
    },
    {
        slug: "oficina-escrever-para-sentir",
        titulo: "Oficina Escrever para sentir",
        tipo: "Oficina",
        data: "2027-02-14",
        horario: "10h",
        local: "Local a confirmar",
        entrada: "A confirmar",
        resumo: "Exercícios de escrita criativa e partilha em roda.",
        descricao: [
            "Uma manhã de exercícios de escrita criativa, seguida de leitura em roda.",
            "[Descrição completa a ser inserida pela autora.]"
        ],
        link: "",
        fotos: [],
        exemplo: true
    },
    {
        slug: "lancamento-cartas-para-dias-nublados",
        titulo: "Conversa e leitura: Cartas para dias nublados",
        tipo: "Lançamento",
        data: "2027-03-06",
        horario: "17h",
        local: "Local a confirmar",
        entrada: "Gratuita",
        resumo: "Leitura de trechos do livro e bate-papo com a autora.",
        descricao: [
            "Leitura de trechos das crônicas e conversa sobre o processo de escrever.",
            "[Descrição completa a ser inserida pela autora.]"
        ],
        link: "",
        fotos: [],
        exemplo: true
    },

    /* ---------- Eventos já realizados (histórico) ---------- */

    {
        slug: "sarau-de-primavera-2026",
        titulo: "Sarau de Primavera",
        tipo: "Sarau",
        data: "2026-10-10",
        horario: "16h",
        local: "Local do evento",
        entrada: "Gratuita",
        resumo: "Tarde de poemas e microfone aberto.",
        descricao: [
            "[Texto sobre como foi o sarau, a ser inserido pela autora.]"
        ],
        link: "",
        fotos: [
            { src: "", legenda: "Abertura do sarau" },
            { src: "", legenda: "Microfone aberto" },
            { src: "", legenda: "Roda de conversa" },
            { src: "", legenda: "Encerramento" }
        ],
        exemplo: true
    },
    {
        slug: "recital-entrelinhas",
        titulo: "Recital Entrelinhas",
        tipo: "Recital",
        data: "2026-08-22",
        horario: "19h",
        local: "Local do evento",
        entrada: "Gratuita",
        resumo: "Poesia em voz alta, direto do palco.",
        descricao: [
            "[Texto sobre o recital, a ser inserido pela autora.]"
        ],
        link: "",
        fotos: [
            { src: "", legenda: "No palco" },
            { src: "", legenda: "Plateia" },
            { src: "", legenda: "Bastidores" }
        ],
        exemplo: true
    },
    {
        slug: "roda-de-leitura-2026",
        titulo: "Roda de leitura",
        tipo: "Roda de leitura",
        data: "2026-05-16",
        horario: "15h",
        local: "Local do evento",
        entrada: "Gratuita",
        resumo: "Leitura partilhada de textos e crônicas.",
        descricao: [
            "[Texto sobre a roda de leitura, a ser inserido pela autora.]"
        ],
        link: "",
        fotos: [],
        exemplo: true
    }
];
