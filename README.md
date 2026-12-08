# Entregável 3 – Interatividade e useState

Aplicação interativa de **carrinho de compras** feita com React, `useState` e Tailwind CSS.

## Funcionalidades

- **Parte 1 – Contador:** contador com `useState` (aumentar, diminuir e zerar) para observar o ciclo de re-renderização.
- **Parte 2 – Carrinho de compras:**
  - lista de produtos com estado gerenciado no `App`;
  - adicionar, aumentar, diminuir e remover itens usando o spread operator (`[...carrinho, item]`, `{ ...item, quantidade }`), `map` e `filter`, sem mutar o estado;
  - cálculo do valor total e da quantidade de itens com `reduce`;
  - feedback visual no botão ao adicionar (fica verde com "✓ Adicionado!").
- **Parte 3 – Desafio (checkout):** formulário com validação. Se o nome estiver vazio, o campo ganha **borda vermelha** e uma **mensagem de erro** (Tailwind). O e-mail, se preenchido, também é validado.

## Visual

Tema escuro e minimalista (tons de zinco, bordas finas, sem gradientes). As fotos dos produtos ficam em `public/produtos` e os ícones são SVGs próprios em `components/Icones.jsx` (sem emojis).

## Estrutura

```
src/
├── App.jsx                   # estado do carrinho e funções de adicionar/remover
├── data/produtos.js          # catálogo + formatador de moeda
└── components/
    ├── Contador.jsx
    ├── ProdutoCard.jsx       # feedback visual do botão
    ├── Carrinho.jsx          # itens, quantidades e total
    └── Checkout.jsx          # formulário com validação
```

## Como rodar

```bash
npm install
npm run dev
```

## Parte 4 – Reflexão

**Por que não devemos mutar o estado diretamente (ex: `carrinho.push(item)`) e qual a importância do spread operator (`[...carrinho, item]`) no React?**

O React decide se precisa renderizar de novo comparando a **referência** do estado antigo com a do novo (`Object.is`). Quando fazemos `carrinho.push(item)`, alteramos o mesmo array na memória: a referência continua igual, então o React entende que "nada mudou" e **a tela não é atualizada** (ou é atualizada de forma inconsistente em outro render qualquer). Além disso, mutar o estado quebra recursos que dependem do valor anterior, como `useEffect` com dependências, `React.memo`, comparações para desfazer/refazer e o modo estrito, que pode executar funções duas vezes.

O spread operator cria um **novo array (ou objeto)** copiando os itens existentes e acrescentando/alterando o que for necessário: `setCarrinho([...carrinho, item])`. Com uma nova referência, o React detecta a mudança, re-renderiza o componente e mantém o estado anterior intacto. Isso torna o fluxo de dados previsível (cada render tem seu "retrato" do estado) e evita bugs difíceis de rastrear. O mesmo princípio vale para objetos: `{ ...item, quantidade: item.quantidade + 1 }` em vez de `item.quantidade++`.
