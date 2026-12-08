// As fotos ficam em public/produtos e são servidas a partir da raiz do site
export const produtos = [
  { id: 1, nome: 'Fone Bluetooth', categoria: 'Áudio', preco: 199.9, imagem: '/produtos/fone.png' },
  { id: 2, nome: 'Teclado Mecânico 60%', categoria: 'Periféricos', preco: 349.0, imagem: '/produtos/teclado.png' },
  { id: 3, nome: 'Mouse Sem Fio', categoria: 'Periféricos', preco: 129.5, imagem: '/produtos/mouse.webp' },
  { id: 4, nome: 'Monitor 24"', categoria: 'Monitores', preco: 899.0, imagem: '/produtos/monitor.webp' },
  { id: 5, nome: 'Webcam Full HD', categoria: 'Vídeo', preco: 239.9, imagem: '/produtos/webcam.webp' },
  { id: 6, nome: 'Cadeira de Escritório', categoria: 'Mobília', preco: 1199.0, imagem: '/produtos/cadeira.png' },
]

export const formatarPreco = (valor) =>
  valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
