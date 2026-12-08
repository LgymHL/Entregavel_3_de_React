import { useState } from 'react'
import { IconeMais, IconeMenos } from './Icones.jsx'

// Parte 1: contador simples para observar o ciclo de re-renderização.
// Cada chamada de setContador agenda um novo render do componente com o valor atualizado.
function Contador() {
  const [contador, setContador] = useState(0)

  return (
    <section className="flex items-center justify-between gap-4 rounded-lg border border-zinc-800 px-4 py-3">
      <div>
        <h2 className="text-sm font-medium">Contador</h2>
        <p className="text-xs text-zinc-500">Cada clique gera um novo render.</p>
      </div>

      <div className="flex items-center gap-1">
        <button
          onClick={() => setContador((valorAtual) => valorAtual - 1)}
          className="flex h-8 w-8 items-center justify-center rounded-md text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100"
          aria-label="Diminuir"
        >
          <IconeMenos />
        </button>
        <span className="w-10 text-center text-lg font-medium tabular-nums">{contador}</span>
        <button
          onClick={() => setContador((valorAtual) => valorAtual + 1)}
          className="flex h-8 w-8 items-center justify-center rounded-md text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100"
          aria-label="Aumentar"
        >
          <IconeMais />
        </button>
        <button
          onClick={() => setContador(0)}
          className="ml-2 rounded-md px-2 py-1 text-xs text-zinc-500 hover:bg-zinc-800 hover:text-zinc-200"
        >
          Zerar
        </button>
      </div>
    </section>
  )
}

export default Contador
