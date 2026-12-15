/* =====================================================
   BLOG DÊLÍRIOS - LIVROS (TEMPORÁRIO)

   Todos os livros abaixo são FICTÍCIOS. Quando a Valéria
   passar os dados reais, troque cada item e apague a linha
   "exemplo: true" (ela mostra o selo "Exemplo" na vitrine).

   - capa: caminho da imagem (ex.: "assets/books/onde-o-afeto.jpg").
           Vazio = o site desenha uma capa provisória.
   - formatos: onde o livro está disponível.
   - linkAmazon: link direto do livro na Amazon.
           Vazio = aparece "Em breve na Amazon".
   ===================================================== */

const LIVROS = [
    {
        slug: "onde-o-afeto-faz-morada",
        titulo: "Onde o afeto faz morada",
        genero: "Poemas",
        sinopse: "Poemas sobre o afeto como lugar de abrigo, de memória e de recomeço.",
        preco: "R$ 24,90",
        formatos: ["E-book Kindle"],
        capa: "",
        linkAmazon: "https://www.amazon.com.br/dp/EXEMPLO0001",
        exemplo: true
    },
    {
        slug: "cartas-para-dias-nublados",
        titulo: "Cartas para dias nublados",
        genero: "Crônicas",
        sinopse: "Crônicas para ler nos dias em que a gente precisa de um pouco de companhia.",
        preco: "R$ 19,90",
        formatos: ["E-book Kindle"],
        capa: "",
        linkAmazon: "https://www.amazon.com.br/dp/EXEMPLO0002",
        exemplo: true
    },
    {
        slug: "caderno-de-lirios",
        titulo: "Caderno de lírios",
        genero: "Poemas",
        sinopse: "Versos curtos para ler devagar, um por dia.",
        preco: "R$ 14,90",
        formatos: ["E-book Kindle"],
        capa: "",
        linkAmazon: "https://www.amazon.com.br/dp/EXEMPLO0003",
        exemplo: true
    }
];
