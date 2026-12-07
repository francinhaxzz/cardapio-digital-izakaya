# Cardápio Digital — Izakaya (Cozinha Japonesa)

Projeto prático avaliativo desenvolvido para a disciplina de **Front-End** (**Atividade 02 – Desenvolvimento de cardápio digital**).

## Sobre o Projeto

O **Izakaya** é um cardápio digital interativo para um restaurante fictício de culinária japonesa contemporânea, pensado com foco em experiência do usuário (UX), leitura rápida no celular (estilo cardápio via QR Code) e visual refinado no computador.

## Funcionalidades Implementadas

* **Catálogo completo:** 15 pratos divididos em 5 categorias (*Entradas*, *Sushis & Sashimis*, *Pratos Quentes*, *Bebidas* e *Sobremesas*), com imagens locais, descrições, avaliações, porções, badges e preços.
* **Filtro por categorias:** botões circulares com ícones minimalistas e estado ativo destacado.
* **Busca em tempo real:** pesquisa instantânea por nome do prato, categoria ou ingredientes.
* **Modal de detalhes do prato:** exibe foto ampliada, descrição completa, lista de ingredientes, porção e botão de adição à comanda (fecha por botão, clique fora ou tecla `Esc`).
* **Comanda / Carrinho lateral:** controle de quantidades (`+` / `-`), remoção individual, cálculo automático do total, persistência via `localStorage` e simulação de envio do pedido.
* **Modo Claro / Escuro (Light & Dark Mode):** alternância suave usando Variáveis CSS com preferência salva no navegador.
* **Layout responsivo (Mobile-First):** adaptação fluida para celular (1 coluna), tablet (2 colunas) e desktop (3 colunas).

## Tecnologias Utilizadas

* **HTML5 semântico** (`header`, `nav`, `main`, `section`, `article`, `aside`, `footer`)
* **CSS3 puro** (Variáveis CSS, Flexbox, CSS Grid e `@media queries`)
* **JavaScript puro (ES6+)** (manipulação do DOM, eventos e `localStorage`)

## Estrutura de Pastas

```text
cardapio-digital-izakaya/
├── index.html          # Estrutura semântica principal
├── README.md           # Documentação do projeto
├── css/
│   └── style.css       # Estilização, temas Light/Dark e responsividade
├── js/
│   ├── menu-data.js    # Base de dados dos 15 pratos e categorias
│   └── script.js       # Lógica de filtros, busca, modal, comanda e tema
└── img/                # Fotografias locais dos pratos e banners
```

## Como Executar

Não é necessário instalar nenhuma dependência ou servidor:

1. Baixe ou clone a pasta `cardapio-digital-izakaya`.
2. Abra o arquivo `index.html` diretamente em qualquer navegador moderno (Chrome, Edge, Firefox ou Safari).
