import { useState } from 'react'
import { formatarPreco } from '../data/produtos.js'
import { IconeCheck, IconeFechar } from './Icones.jsx'

// Desafio: formulário de checkout com validação simples.
function Checkout({ total, quantidadeItens, onFinalizar }) {
  const [form, setForm] = useState({ nome: '', email: '', pagamento: 'pix' })
  const [erros, setErros] = useState({})
  const [sucesso, setSucesso] = useState(false)

  function handleChange(evento) {
    const { name, value } = evento.target
    // Atualiza o objeto de forma imutável com o spread operator
    setForm({ ...form, [name]: value })
    if (erros[name]) setErros({ ...erros, [name]: undefined })
  }

  function validar() {
    const novosErros = {}
    if (form.nome.trim() === '') novosErros.nome = 'Informe seu nome.'
    if (form.email.trim() !== '' && !/^\S+@\S+\.\S+$/.test(form.email)) {
      novosErros.email = 'E-mail inválido.'
    }
    return novosErros
  }

  function handleSubmit(evento) {
    evento.preventDefault()
    const novosErros = validar()
    setErros(novosErros)
    if (Object.keys(novosErros).length > 0) return

    setSucesso(true)
    onFinalizar()
    setForm({ nome: '', email: '', pagamento: 'pix' })
  }

  // Borda vermelha quando o campo tem erro
  const classeCampo = (campo) =>
    `w-full rounded-md border bg-zinc-900 px-3 py-2 text-sm text-zinc-100 outline-none transition placeholder:text-zinc-600 ${
      erros[campo] ? 'border-red-500 focus:border-red-400' : 'border-zinc-800 focus:border-zinc-500'
    }`

  return (
    <section aria-label="Checkout" className="rounded-lg border border-zinc-800">
      <h2 className="border-b border-zinc-800 px-4 py-3 text-sm font-medium">Checkout</h2>

      <div className="p-4">
        {sucesso && (
          <div role="status" className="mb-4 flex items-center gap-2 rounded-md border border-emerald-900 bg-emerald-950/40 px-3 py-2 text-sm text-emerald-400">
            <IconeCheck />
            <span className="flex-1">Pedido realizado.</span>
            <button onClick={() => setSucesso(false)} className="text-emerald-600 hover:text-emerald-300" aria-label="Fechar aviso">
              <IconeFechar />
            </button>
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <div>
            <label htmlFor="nome" className="mb-1.5 block text-xs text-zinc-400">Nome completo</label>
            <input id="nome" name="nome" value={form.nome} onChange={handleChange} className={classeCampo('nome')} placeholder="Seu nome" aria-invalid={Boolean(erros.nome)} />
            {erros.nome && <p className="mt-1.5 text-xs text-red-400">{erros.nome}</p>}
          </div>

          <div>
            <label htmlFor="email" className="mb-1.5 block text-xs text-zinc-400">
              E-mail <span className="text-zinc-600">(opcional)</span>
            </label>
            <input id="email" name="email" type="email" value={form.email} onChange={handleChange} className={classeCampo('email')} placeholder="voce@exemplo.com" aria-invalid={Boolean(erros.email)} />
            {erros.email && <p className="mt-1.5 text-xs text-red-400">{erros.email}</p>}
          </div>

          <div>
            <label htmlFor="pagamento" className="mb-1.5 block text-xs text-zinc-400">Pagamento</label>
            <select id="pagamento" name="pagamento" value={form.pagamento} onChange={handleChange} className={classeCampo('pagamento')}>
              <option value="pix">Pix</option>
              <option value="cartao">Cartão de crédito</option>
              <option value="boleto">Boleto</option>
            </select>
          </div>

          <button
            type="submit"
            disabled={quantidadeItens === 0}
            className="w-full rounded-md bg-zinc-100 py-2.5 text-sm font-medium text-zinc-900 transition hover:bg-white disabled:cursor-not-allowed disabled:bg-zinc-800 disabled:text-zinc-500"
          >
            {quantidadeItens === 0 ? 'Carrinho vazio' : `Finalizar compra · ${formatarPreco(total)}`}
          </button>
        </form>
      </div>
    </section>
  )
}

export default Checkout
