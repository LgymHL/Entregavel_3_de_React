import { useState } from 'react'
import Contador from './components/Contador.jsx'
import ProdutoCard from './components/ProdutoCard.jsx'
import Carrinho from './components/Carrinho.jsx'
import Checkout from './components/Checkout.jsx'
import { IconeSacola } from './components/Icones.jsx'
import { produtos } from './data/produtos.js'

function App() {
  // useState retorna [valorAtual, funcaoAtualizadora]
  const [carrinho, setCarrinho] = useState([])

  // Usamos a forma funcional setCarrinho((atual) => ...) para sempre partir do valor mais recente,
  // mesmo se vários cliques acontecerem antes do próximo render.
  function adicionarItem(produto) {
    setCarrinho((atual) => {
      const existente = atual.find((item) => item.id === produto.id)

      if (existente) {
        // Cria um NOVO array e um NOVO objeto para o item alterado (nunca carrinho.push)
        return atual.map((item) =>
          item.id === produto.id ? { ...item, quantidade: item.quantidade + 1 } : item,
        )
      }
      return [...atual, { ...produto, quantidade: 1 }]
    })
  }

  function aumentar(id) {
    setCarrinho((atual) => atual.map((item) => (item.id === id ? { ...item, quantidade: item.quantidade + 1 } : item)))
  }

  function diminuir(id) {
    setCarrinho((atual) =>
      atual
        .map((item) => (item.id === id ? { ...item, quantidade: item.quantidade - 1 } : item))
        .filter((item) => item.quantidade > 0),
    )
  }

  function removerItem(id) {
    setCarrinho((atual) => atual.filter((item) => item.id !== id))
  }

  // Valores derivados: calculados a cada render a partir do estado
  const total = carrinho.reduce((soma, item) => soma + item.preco * item.quantidade, 0)
  const quantidadeItens = carrinho.reduce((soma, item) => soma + item.quantidade, 0)

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-10 border-b border-zinc-800 bg-zinc-950/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <span className="text-sm font-semibold tracking-tight">techstore</span>
          <a
            href="#carrinho"
            className="flex items-center gap-2 rounded-md px-2 py-1 text-sm text-zinc-400 hover:text-zinc-100"
            aria-label={`Carrinho com ${quantidadeItens} itens`}
          >
            <IconeSacola />
            <span className="tabular-nums">{quantidadeItens}</span>
          </a>
        </div>
      </header>

      <main className="mx-auto grid max-w-6xl gap-10 px-4 py-10 lg:grid-cols-[1fr_340px]">
        <div className="space-y-8">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">Setup</h1>
            <p className="mt-1 text-sm text-zinc-500">{produtos.length} produtos</p>
          </div>

          <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3">
            {produtos.map((produto) => (
              <ProdutoCard key={produto.id} produto={produto} onAdicionar={adicionarItem} />
            ))}
          </div>

          <Contador />
        </div>

        <aside id="carrinho" className="space-y-4 lg:sticky lg:top-20 lg:self-start">
          <Carrinho
            itens={carrinho}
            total={total}
            onAumentar={aumentar}
            onDiminuir={diminuir}
            onRemover={removerItem}
            onLimpar={() => setCarrinho([])}
          />
          <Checkout total={total} quantidadeItens={quantidadeItens} onFinalizar={() => setCarrinho([])} />
        </aside>
      </main>
    </div>
  )
}

export default App
