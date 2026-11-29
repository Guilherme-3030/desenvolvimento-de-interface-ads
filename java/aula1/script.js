console.log("Olá, estudante de ADS!");
console.log("Minha primeira aplicação JavaScript.");

// Laboratório 1: cadastro com valores de exemplo modificados.
const nome = "Mariana Silva";
const email = "mariana@example.com";
let idade = 23;
let usuarioAtivo = false;
const anoNascimento = 2003;
const idadeEstimada = 2026 - anoNascimento;
const dados = `DADOS DO USUÁRIO
Nome: ${nome}
E-mail: ${email}
Idade: ${idade}
Usuário ativo: ${usuarioAtivo}
Ano de nascimento: ${anoNascimento}
Idade estimada em 2026: ${idadeEstimada}`;
console.log(dados);
document.getElementById("dadosUsuario").textContent = dados;

// Laboratório 2: operações com dois números.
const botao = document.getElementById("btnCalcular");
botao.addEventListener("click", function () {
  const campo1 = document.getElementById("numero1");
  const campo2 = document.getElementById("numero2");
  const resultado = document.getElementById("resultado");
  // Verificar campos vazios antes da conversão.
  if (campo1.value === "" || campo2.value === "") {
    resultado.textContent = "Preencha os dois números.";
    return;
  }
  const numero1 = Number(campo1.value);
  const numero2 = Number(campo2.value);
  if (!Number.isFinite(numero1) || !Number.isFinite(numero2)) {
    resultado.textContent = "Informe números válidos.";
    return;
  }
  const soma = numero1 + numero2;
  const subtracao = numero1 - numero2;
  const multiplicacao = numero1 * numero2;
  const divisao = numero2 === 0 ? "Não é possível dividir por zero." : numero1 / numero2;
  resultado.innerHTML = `<p>Soma: ${soma}</p><p>Subtração: ${subtracao}</p><p>Multiplicação: ${multiplicacao}</p><p>Divisão: ${divisao}</p>`;
});

// Laboratório 3: média aritmética com validação de notas.
document.getElementById("calcular").addEventListener("click", function () {
  const t1 = document.getElementById("nota1").value;
  const t2 = document.getElementById("nota2").value;
  const t3 = document.getElementById("nota3").value;
  const resultado = document.getElementById("resultadoMedia");
  if (t1 === "" || t2 === "" || t3 === "") {
    resultado.textContent = "Erro: preencha as três notas.";
    return;
  }
  const n1 = Number(t1), n2 = Number(t2), n3 = Number(t3);
  if (!Number.isFinite(n1) || n1 < 0 || n1 > 10 ||
      !Number.isFinite(n2) || n2 < 0 || n2 > 10 ||
      !Number.isFinite(n3) || n3 < 0 || n3 > 10) {
    resultado.textContent = "Erro: as notas devem estar entre 0 e 10.";
    return;
  }
  const media = (n1 + n2 + n3) / 3;
  resultado.textContent = "Média: " + media.toFixed(2);
});
