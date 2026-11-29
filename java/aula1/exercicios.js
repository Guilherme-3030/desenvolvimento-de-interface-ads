// Exercícios de fixação — Aula 1. Blocos evitam repetir nomes de variáveis.
const respostasAula1 = [];
function registrar(texto) {
  console.log(texto);
  respostasAula1.push(texto);
}
// 1. Cadastro de estudante (dados fictícios).
{
  const nome = "Mariana Silva";
  const matricula = "00000001";
  const curso = "ADS";
  const periodo = 2;
  const situacaoAcademica = "Ativa";
  registrar(`1. Estudante: ${nome} | Matrícula: ${matricula} | Curso: ${curso} | Período: ${periodo} | Situação: ${situacaoAcademica}`);
}
// 2. Compra.
{
  const preco = 150;
  const quantidade = 3;
  const valorTotal = preco * quantidade;
  registrar(`2. Compra: R$ ${valorTotal.toFixed(2)}`);
}
// 3. Desconto de 15%.
{
  const preco = 200;
  const desconto = preco * 0.15;
  const precoFinal = preco - desconto;
  registrar(`3. Desconto: R$ ${desconto.toFixed(2)} | Final: R$ ${precoFinal.toFixed(2)}`);
}
// 4. Comparação.
{
  const idade = 18;
  registrar(`4. Idade > 18: ${idade > 18} | Idade < 18: ${idade < 18} | Idade === 18: ${idade === 18} | Idade >= 18: ${idade >= 18}`);
}
// 5. Operadores lógicos.
{
  const idade = 22;
  const possuiCadastro = true;
  const contaAtiva = true;
  registrar(`5. Idade mínima e cadastro: ${idade >= 18 && possuiCadastro} | Conta ativa ou cadastro: ${contaAtiva || possuiCadastro} | Conta não ativa: ${!contaAtiva}`);
}
// 6. Par ou ímpar.
{
  const numero = 8;
  registrar(`6. ${numero} é ${numero % 2 === 0 ? "par" : "ímpar"}.`);
}
document.getElementById("exerciciosSaida").textContent = respostasAula1.join("\n\n");
