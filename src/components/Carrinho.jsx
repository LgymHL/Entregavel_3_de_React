import { formatarPreco } from '../data/produtos.js'
import { IconeLixeira, IconeMais, IconeMenos, IconeSacola } from './Icones.jsx'

const botaoQtd =
  'flex h-6 w-6 items-center justify-center rounded text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100'

function Carrinho({ itens, total, onAumentar, onDiminuir, onRemover, onLimpar }) {
  return (
    <section aria-label="Carrinho" className="rounded-lg border border-zinc-800">
      <div className="flex items-center justify-between border-b border-zinc-800 px-4 py-3">
        <h2 className="text-sm font-medium">Carrinho</h2>
        {itens.length > 0 && (
          <button onClick={onLimpar} className="text-xs text-zinc-500 hover:text-zinc-200">
            Esvaziar
          </button>
        )}
      </div>

      {itens.length === 0 ? (
        <div className="flex flex-col items-center gap-2 px-4 py-10 text-zinc-500">
          <IconeSacola className="h-6 w-6" />
          <p className="text-sm">Seu carrinho está vazio.</p>
        </div>
      ) : (
        <ul className="divide-y divide-zinc-800/70">
          {itens.map((item) => (
            <li key={item.id} className="flex items-center gap-3 px-4 py-3">
              <div className="h-12 w-12 shrink-0 overflow-hidden rounded-md bg-zinc-200">
                <img src={item.imagem} alt="" className="h-full w-full object-contain p-1.5 mix-blend-multiply" />
              </div>

              <div className="min-w-0 flex-1">
                <p className="truncate text-sm text-zinc-200">{item.nome}</p>
                <div className="mt-1 flex items-center gap-1">
                  <button onClick={() => onDiminuir(item.id)} className={botaoQtd} aria-label={`Diminuir ${item.nome}`}>
                    <IconeMenos className="h-3.5 w-3.5" />
                  </button>
                  <span className="w-5 text-center text-xs tabular-nums">{item.quantidade}</span>
                  <button onClick={() => onAumentar(item.id)} className={botaoQtd} aria-label={`Aumentar ${item.nome}`}>
                    <IconeMais className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <div className="flex flex-col items-end gap-1">
                <span className="text-sm tabular-nums">{formatarPreco(item.preco * item.quantidade)}</span>
                <button
                  onClick={() => onRemover(item.id)}
                  className="text-zinc-600 hover:text-red-400"
                  aria-label={`Remover ${item.nome}`}
                >
                  <IconeLixeira />
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      <div className="flex items-center justify-between border-t border-zinc-800 px-4 py-3">
        <span className="text-sm text-zinc-400">Total</span>
        <span className="text-lg font-medium tabular-nums">{formatarPreco(total)}</span>
      </div>
    </section>
  )
}

export default Carrinho
