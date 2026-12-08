import { useEffect, useState } from 'react'
import { formatarPreco } from '../data/produtos.js'
import { IconeCheck, IconeMais } from './Icones.jsx'

function ProdutoCard({ produto, onAdicionar }) {
  // Estado local só para o feedback visual do botão
  const [adicionado, setAdicionado] = useState(false)

  // Volta o botão ao normal depois de 1,2 s (e limpa o timer se o card sair da tela)
  useEffect(() => {
    if (!adicionado) return
    const id = setTimeout(() => setAdicionado(false), 1200)
    return () => clearTimeout(id)
  }, [adicionado])

  function handleClick() {
    onAdicionar(produto)
    setAdicionado(true)
  }

  return (
    <article className="group flex flex-col">
      {/* Fundo claro + mix-blend-multiply: o branco das fotos se funde com o fundo do quadro */}
      <div className="aspect-square overflow-hidden rounded-lg bg-zinc-200">
        <img
          src={produto.imagem}
          alt={produto.nome}
          loading="lazy"
          className="h-full w-full object-contain p-6 mix-blend-multiply transition duration-300 group-hover:scale-105"
        />
      </div>

      <div className="mt-3 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs text-zinc-500">{produto.categoria}</p>
          <h3 className="truncate text-sm text-zinc-200">{produto.nome}</h3>
        </div>
        <p className="shrink-0 text-sm font-medium tabular-nums">{formatarPreco(produto.preco)}</p>
      </div>

      <button
        onClick={handleClick}
        className={`mt-3 flex items-center justify-center gap-2 rounded-md border px-3 py-2 text-sm transition-colors ${
          adicionado
            ? 'border-zinc-100 bg-zinc-100 text-zinc-900'
            : 'border-zinc-800 text-zinc-300 hover:border-zinc-600 hover:text-zinc-100'
        }`}
      >
        {adicionado ? <IconeCheck /> : <IconeMais />}
        {adicionado ? 'Adicionado' : 'Adicionar'}
      </button>
    </article>
  )
}

export default ProdutoCard
