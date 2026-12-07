/**
 * ============================================================================
 * BASE DE DADOS DO CARDÁPIO — IZAKAYA (COZINHA JAPONESA)
 * ============================================================================
 * Separar os dados dos pratos em um arquivo próprio facilita a manutenção,
 * permite adicionar ou editar itens sem mexer na lógica da página e deixa
 * o projeto muito mais organizado.
 */

// Lista de categorias exibidas nos botões circulares de filtro
const CATEGORIES = [
  { id: "todos", label: "Todos", icon: "grid" },
  { id: "entradas", label: "Entradas", icon: "dumpling" },
  { id: "sushis", label: "Sushis & Sashimis", icon: "sushi" },
  { id: "quentes", label: "Pratos Quentes", icon: "ramen" },
  { id: "bebidas", label: "Bebidas", icon: "drink" },
  { id: "sobremesas", label: "Sobremesas", icon: "dessert" }
];

// Catálogo completo com os 15 pratos do restaurante Izakaya
const MENU_ITEMS = [
  // ======================= ENTRADAS (3 itens) =======================
  {
    id: 1,
    nome: "Guioza Suíno na Chapa",
    categoria: "entradas",
    categoriaLabel: "Entradas",
    preco: 28.9,
    avaliacao: 4.9,
    avaliacoesCount: 342,
    porcao: "6 unidades",
    badge: "Mais pedido",
    badgeTipo: "destaque",
    imagem: "img/guioza.jpg",
    descricaoCurta: "Pastéis orientais selados na chapa, recheados com carne suína temperada e gengibre.",
    descricaoCompleta: "Massa artesanal fina, dourada e crocante na base e macia no vapor. Acompanha molho ponzu artesanal com óleo de gergelim torrado e cebolinha fresca.",
    ingredientes: ["Massa artesanal", "Carne suína", "Repolho", "Gengibre fresco", "Alho-poró", "Molho ponzu"]
  },
  {
    id: 2,
    nome: "Sunomono Tradicional",
    categoria: "entradas",
    categoriaLabel: "Entradas",
    preco: 22.5,
    avaliacao: 4.7,
    avaliacoesCount: 198,
    porcao: "180g",
    badge: "Leve",
    badgeTipo: "suave",
    imagem: "img/sunomono.jpg",
    descricaoCurta: "Salada agridoce refrescante de pepino japonês laminado fino com kani e gergelim.",
    descricaoCompleta: "Pepino japonês fatiado na faca, marinado em vinagre de arroz suave, finalizado com tiras delicadas de kani-kama e gergelim branco e preto tostados.",
    ingredientes: ["Pepino japonês", "Vinagre de arroz", "Kani-kama", "Gergelim torrado", "Gengibre"]
  },
  {
    id: 3,
    nome: "Harumaki de Legumes",
    categoria: "entradas",
    categoriaLabel: "Entradas",
    preco: 24.9,
    avaliacao: 4.8,
    avaliacoesCount: 164,
    porcao: "4 unidades",
    badge: "Vegetariano",
    badgeTipo: "veg",
    imagem: "img/harumaki.jpg",
    descricaoCurta: "Rolinhos primavera super crocantes recheados com legumes salteados no shoyu.",
    descricaoCompleta: "Massa finíssima frita até atingir crocância perfeita, recheada com cenoura, repolho, broto de feijão e cogumelo shiitake. Servido com molho agridoce da casa.",
    ingredientes: ["Massa harumaki", "Cenoura", "Repolho roxo", "Shiitake", "Broto de feijão", "Molho agridoce"]
  },

  // =================== SUSHIS & SASHIMIS (4 itens) ===================
  {
    id: 4,
    nome: "Combinado Izakaya",
    categoria: "sushis",
    categoriaLabel: "Sushis & Sashimis",
    preco: 84.9,
    avaliacao: 4.9,
    avaliacoesCount: 812,
    porcao: "16 peças",
    badge: "Escolha do Chef",
    badgeTipo: "chef",
    imagem: "img/combinado-izakaya.jpg",
    descricaoCurta: "Seleção especial do chef com 6 sashimis de salmão, 4 niguiris e 6 uramakis.",
    descricaoCompleta: "Nossa assinatura para compartilhar ou saborear sem pressa: cortes frescos de salmão selecionado, niguiris pincelados com tarê cítrico e uramakis especiais com ovas massagô.",
    ingredientes: ["Salmão fresco", "Arroz shari", "Cream cheese", "Alga nori", "Ovas massagô", "Gengibre e wasabi"]
  },
  {
    id: 5,
    nome: "Sashimi de Salmão",
    categoria: "sushis",
    categoriaLabel: "Sushis & Sashimis",
    preco: 49.9,
    avaliacao: 4.9,
    avaliacoesCount: 625,
    porcao: "8 fatias",
    badge: "Mais pedido",
    badgeTipo: "destaque",
    imagem: "img/sashimi-salmao.jpg",
    descricaoCurta: "Fatias altas e frescas de salmão premium servidas sobre folha de shissô.",
    descricaoCompleta: "Cortes precisos da parte mais marmorizada do salmão chileno fresco, servidos resfriados com folha de shissô, nabo ralado (daikon), wasabi e shoyu tradicional.",
    ingredientes: ["Salmão chileno fresco", "Folha de shissô", "Nabo daikon", "Wasabi", "Shoyu"]
  },
  {
    id: 6,
    nome: "Uramaki Filadélfia",
    categoria: "sushis",
    categoriaLabel: "Sushis & Sashimis",
    preco: 36.9,
    avaliacao: 4.8,
    avaliacoesCount: 530,
    porcao: "8 unidades",
    badge: "Clássico",
    badgeTipo: "suave",
    imagem: "img/uramaki-filadelfia.jpg",
    descricaoCurta: "Enrolado invertido de salmão fresco com cream cheese cremoso e cebolinha.",
    descricaoCompleta: "Arroz japonês temperado no ponto exato por fora, finalizado com gergelim torrado, recheado com salmão fresco em cubos, cream cheese e toque de cebolinha verde.",
    ingredientes: ["Salmão fresco", "Cream cheese", "Arroz shari", "Alga nori", "Gergelim", "Cebolinha"]
  },
  {
    id: 7,
    nome: "Hot Roll Crocante",
    categoria: "sushis",
    categoriaLabel: "Sushis & Sashimis",
    preco: 38.5,
    avaliacao: 4.9,
    avaliacoesCount: 740,
    porcao: "8 unidades",
    badge: "Mais pedido",
    badgeTipo: "destaque",
    imagem: "img/hot-roll.jpg",
    descricaoCurta: "Sushi empanado na farinha panko, recheado com salmão e finalizado com tarê.",
    descricaoCompleta: "Servido quentinho e extremamente crocante por fora, com interior cremoso de salmão e cream cheese. Coberto com molho tarê artesanal e cebolinha fresca.",
    ingredientes: ["Salmão", "Cream cheese", "Farinha panko", "Arroz shari", "Alga nori", "Molho tarê"]
  },

  // ===================== PRATOS QUENTES (3 itens) =====================
  {
    id: 8,
    nome: "Lámen Tonkotsu",
    categoria: "quentes",
    categoriaLabel: "Pratos Quentes",
    preco: 56.9,
    avaliacao: 4.9,
    avaliacoesCount: 418,
    porcao: "550ml",
    badge: "Escolha do Chef",
    badgeTipo: "chef",
    imagem: "img/lamen-tonkotsu.jpg",
    descricaoCurta: "Caldo cremoso cozido por 12h com macarrão artesanal, chashu e ovo marinado.",
    descricaoCompleta: "Autêntico lámen japonês com caldo rico e aromático, pancetta suína braseada (chashu), ovo ajitama de gema cremosa, alga nori, broto de bambu e cebolinha.",
    ingredientes: ["Caldo tonkotsu 12h", "Macarrão lámen", "Chashu suíno", "Ovo ajitama", "Alga nori", "Cebolinha"]
  },
  {
    id: 9,
    nome: "Yakisoba Clássico",
    categoria: "quentes",
    categoriaLabel: "Pratos Quentes",
    preco: 44.9,
    avaliacao: 4.8,
    avaliacoesCount: 389,
    porcao: "450g",
    badge: "Clássico",
    badgeTipo: "suave",
    imagem: "img/yakisoba.jpg",
    descricaoCurta: "Macarrão oriental salteado na wok com tiras de carne, legumes crocantes e molho especial.",
    descricaoCompleta: "Preparado em fogo alto para preservar a textura dos legumes (brócolis, cenoura, acelga e pimentão), envolvido no molho de shoyu, óleo de gergelim e especiarias.",
    ingredientes: ["Macarrão yakisoba", "Carne bovina", "Brócolis", "Cenoura", "Acelga", "Molho especial da casa"]
  },
  {
    id: 10,
    nome: "Tempurá de Camarão",
    categoria: "quentes",
    categoriaLabel: "Pratos Quentes",
    preco: 52.0,
    avaliacao: 4.8,
    avaliacoesCount: 215,
    porcao: "6 unidades",
    badge: "Crocante",
    badgeTipo: "suave",
    imagem: "img/tempura-camarao.jpg",
    descricaoCurta: "Camarões médios envoltos em massa japonesa aerada e ultraleve.",
    descricaoCompleta: "Camarões frescos preparados na técnica tradicional de tempurá com água gelada para garantir leveza e crocância sem oleosidade. Acompanha molho tentsuyu.",
    ingredientes: ["Camarões frescos", "Massa tempurá", "Molho tentsuyu", "Nabo ralado", "Gengibre"]
  },

  // ======================== BEBIDAS (3 itens) ========================
  {
    id: 11,
    nome: "Chá Verde Gelado com Yuzu",
    categoria: "bebidas",
    categoriaLabel: "Bebidas",
    preco: 16.9,
    avaliacao: 4.8,
    avaliacoesCount: 274,
    porcao: "350ml",
    badge: "Refrescante",
    badgeTipo: "veg",
    imagem: "img/cha-verde-yuzu.jpg",
    descricaoCurta: "Infusão artesanal de chá verde sencha gelado com toque cítrico de yuzu.",
    descricaoCompleta: "Preparado a frio para manter o frescor e zero amargor, harmonizado com néctar cítrico de yuzu japonês, gelo cristalino e folhas de hortelã.",
    ingredientes: ["Chá verde sencha", "Yuzu cítrico", "Gelo cristal", "Hortelã fresca"]
  },
  {
    id: 12,
    nome: "Soda Italiana de Lichia",
    categoria: "bebidas",
    categoriaLabel: "Bebidas",
    preco: 18.5,
    avaliacao: 4.9,
    avaliacoesCount: 310,
    porcao: "350ml",
    badge: "Mais pedido",
    badgeTipo: "destaque",
    imagem: "img/soda-lichia.jpg",
    descricaoCurta: "Água com gás bem gelada com xarope artesanal de lichia e fruta inteira.",
    descricaoCompleta: "Bebida leve, aromática e levemente adocicada que harmoniza perfeitamente com pratos quentes e sushis. Servida com lichias inteiras na taça.",
    ingredientes: ["Água gaseificada", "Xarope de lichia", "Fruta de lichia", "Gelo"]
  },
  {
    id: 13,
    nome: "Saquê Nacional (Dose)",
    categoria: "bebidas",
    categoriaLabel: "Bebidas",
    preco: 26.0,
    avaliacao: 4.7,
    avaliacoesCount: 145,
    porcao: "120ml",
    badge: "Tradicional",
    badgeTipo: "suave",
    imagem: "img/saque.jpg",
    descricaoCurta: "Fermentado de arroz servido gelado ou aquecido na jarra tradicional tokkuri.",
    descricaoCompleta: "Saquê seco e equilibrado, servido no conjunto de cerâmica japonesa (tokkuri e ochoko). Ideal para acompanhar sashimis e entradas quentes. (+18)",
    ingredientes: ["Arroz selecionado", "Água mineral", "Fermento koji"]
  },

  // ======================= SOBREMESAS (2 itens) =======================
  {
    id: 14,
    nome: "Mochi de Morango",
    categoria: "sobremesas",
    categoriaLabel: "Sobremesas",
    preco: 19.9,
    avaliacao: 4.9,
    avaliacoesCount: 290,
    porcao: "2 unidades",
    badge: "Mais pedido",
    badgeTipo: "destaque",
    imagem: "img/mochi-morango.jpg",
    descricaoCurta: "Bolinho macio de arroz glutinoso recheado com morango fresco e pasta doce.",
    descricaoCompleta: "Clássico daifuku japonês preparado diariamente com massa macia de moti envolvendo morango inteiro selecionado e camada delicada de anko (doce de feijão azuki).",
    ingredientes: ["Farinha de arroz glutinoso", "Morango fresco", "Pasta anko", "Amido fino"]
  },
  {
    id: 15,
    nome: "Dorayaki de Matcha",
    categoria: "sobremesas",
    categoriaLabel: "Sobremesas",
    preco: 22.9,
    avaliacao: 4.8,
    avaliacoesCount: 178,
    porcao: "1 unidade grande",
    badge: "Vegetariano",
    badgeTipo: "veg",
    imagem: "img/dorayaki-matcha.jpg",
    descricaoCurta: "Panquecas japonesas fofinhas recheadas com creme aveludado de chá verde matcha.",
    descricaoCompleta: "Duas massas leves com toque de mel recheadas generosamente com creme gelado de matcha cerimonial, finalizado com leve polvilhado de chá verde.",
    ingredientes: ["Massa de panqueca com mel", "Creme de leite fresco", "Matcha cerimonial", "Açúcar refinado"]
  }
];
