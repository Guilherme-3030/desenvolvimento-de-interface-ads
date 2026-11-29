
// LABORATÓRIO 1 - Cadastro simples de usuário
const nome = "Mariana Souza";
const email = "mariana@exemplo.com";
let idade = 21;
let usuarioAtivo = true;
const anoNascimento = 2005;
const idadeEstimada = 2026 - anoNascimento;

console.log("=== LABORATÓRIO 1: CADASTRO ===");
console.log("Nome:", nome);
console.log("E-mail:", email);
console.log("Idade:", idade);
console.log("Usuário ativo:", usuarioAtivo);
console.log("Ano de nascimento:", anoNascimento);
console.log("Idade estimada em 2026:", idadeEstimada);

// LABORATÓRIO 2 - Calculadora de operações
const botaoCalculadora = document.getElementById("btnCalcular");

botaoCalculadora.addEventListener("click", function () {
  const campo1 = document.getElementById("numero1");
  const campo2 = document.getElementById("numero2");
  const resultado = document.getElementById("resultadoCalculadora");

  if (campo1.value === "" || campo2.value === "") {
    resultado.textContent = "Preencha os dois números.";
    return;
  }

  const numero1 = Number(campo1.value);
  const numero2 = Number(campo2.value);
  const soma = numero1 + numero2;
  const subtracao = numero1 - numero2;
  const multiplicacao = numero1 * numero2;
  const divisao = numero2 === 0
    ? "Não é possível dividir por zero."
    : numero1 / numero2;

  resultado.innerHTML = `
    <p>Soma: ${soma}</p>
    <p>Subtração: ${subtracao}</p>
    <p>Multiplicação: ${multiplicacao}</p>
    <p>Divisão: ${divisao}</p>
  `;
});

// LABORATÓRIO 3 - Calculadora de média
const botaoMedia = document.getElementById("btnMedia");

botaoMedia.addEventListener("click", function () {
  const campo1 = document.getElementById("nota1");
  const campo2 = document.getElementById("nota2");
  const campo3 = document.getElementById("nota3");
  const resultado = document.getElementById("resultadoMedia");

  if (campo1.value === "" || campo2.value === "" || campo3.value === "") {
    resultado.textContent = "Erro: preencha as três notas.";
    return;
  }

  const nota1 = Number(campo1.value);
  const nota2 = Number(campo2.value);
  const nota3 = Number(campo3.value);

  if ([nota1, nota2, nota3].some(nota =>
    !Number.isFinite(nota) || nota < 0 || nota > 10)) {
    resultado.textContent = "Erro: as notas devem estar entre 0 e 10.";
    return;
  }

  const media = (nota1 + nota2 + nota3) / 3;
  resultado.textContent = "Média: " + Number(media.toFixed(2));
});

// EXERCÍCIOS DE FIXAÇÃO
console.log("=== EXERCÍCIOS DE FIXAÇÃO ===");

// 1. Cadastro de estudante
const nomeAluno = "Estudante CEUB";
const matricula = "12345678";
const curso = "Análise e Desenvolvimento de Sistemas";
const periodo = "1º período";
const situacaoAcademica = "Matriculado";
console.log("1. Estudante:", nomeAluno, matricula, curso, periodo, situacaoAcademica);

// 2. Compra
const preco = 150;
const quantidade = 3;
const valorTotal = preco * quantidade;
console.log("2. Total da compra: R$", valorTotal);

// 3. Desconto
const precoOriginal = 200;
const percentualDesconto = 15;
const desconto = precoOriginal * percentualDesconto / 100;
const precoFinal = precoOriginal - desconto;
console.log("3. Desconto: R$", desconto, "| Preço final: R$", precoFinal);

// 4. Comparações com idade
const idadeComparacao = 18;
console.log("4. Idade > 18:", idadeComparacao > 18);
console.log("4. Idade < 18:", idadeComparacao < 18);
console.log("4. Idade === 18:", idadeComparacao === 18);
console.log("4. Idade >= 18:", idadeComparacao >= 18);

// 5. Operadores lógicos
const idadeLogica = 22;
const possuiCadastro = true;
const contaAtiva = true;
console.log("5. Maioridade E cadastro:", idadeLogica >= 18 && possuiCadastro);
console.log("5. Conta ativa OU cadastro:", contaAtiva || possuiCadastro);
console.log("5. Cadastro E conta não ativa:", possuiCadastro && !contaAtiva);

// 6. Par ou ímpar
const numeroInteiro = 12;
console.log("6. Número", numeroInteiro, "é", numeroInteiro % 2 === 0 ? "par" : "ímpar");
