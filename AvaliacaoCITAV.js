
const loja = {
  nome: "JOSEMAR SHOP",
  estoque: [                              
    { id: 1, modelo: "LEXUS LX700", preco: 25000, quantidade: 3 },
    { id: 2, modelo: "MERCEDES BENZ",    preco: 28000, quantidade: 2 },
    { id: 3, modelo: "CADILAC ESCALADE 2025",    preco: 45000, quantidade: 1 },
    { id: 4, modelo: "Hyundai HB20",   preco: 18000, quantidade: 4 },
  ]
};

const clientes = [
  { id: 1, nome: "João Monteiro",   saldo: 30000, carros: [] },
  { id: 2, nome: "Manuel Júnior", saldo: 15000, carros: [] },
  { id: 3, nome: "Edna Monteiro", saldo: 50000, carros: [] },
];


function verificarSaldo(cliente, carro) {
  return cliente.saldo >= carro.preco;
}

function verificarEstoque(carro) {
  return carro.quantidade > 0;
}


function realizarVenda(clienteId, carroId) {

  const carro   = loja.estoque.find(c => c.id === carroId);
  const cliente = clientes.find(c => c.id === clienteId);


  if (!carro || !cliente) {
    console.log("Carro ou cliente não encontrado.");
    return;
  }

  if (!verificarEstoque(carro)) {
    console.log(`Venda negada: "${carro.modelo}" está fora de estoque.`);
    return;
  }

  if (!verificarSaldo(cliente, carro)) {
    const dinheiroqfalta = carro.preco - cliente.saldo;
    console.log(`Venda negada: ${cliente.nome} não tem saldo. Faltam Kz ${dinheiroqfalta}.`);
    return;
  }

  cliente.saldo    -= carro.preco;
  carro.quantidade -= 1;                 
  cliente.carros.push(carro.modelo);

  console.log(`Venda realizada! ${cliente.nome} comprou ${carro.modelo}.`);
  console.log(`   Saldo restante: Kz ${cliente.saldo}`);
}


realizarVenda(1, 1);
realizarVenda(2, 3);
realizarVenda(3, 2);