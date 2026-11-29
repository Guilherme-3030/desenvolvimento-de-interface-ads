const respostas = [];
function registrar(texto) {
  console.log(texto);
  respostas.push(texto);
}
// 1. Par ou ímpar: testes com 8 e 11.
function verificarPar(numero) {
  if (numero % 2 === 0) registrar(`1. ${numero}: par`);
  else registrar(`1. ${numero}: ímpar`);
}
verificarPar(8);
verificarPar(11);
// 2. Desconto: 10% a partir de R$ 200.
function calcularDesconto(compra) {
  let total = compra;
  if (compra >= 200) total = compra - compra * 0.10;
  registrar(`2. Compra R$ ${compra.toFixed(2)} — total R$ ${total.toFixed(2)}`);
}
calcularDesconto(199);
calcularDesconto(200);
// 3. Controle de acesso.
function verificarAcesso(idade, cadastroAtivo) {
  if (idade >= 18 && cadastroAtivo) registrar(`3. ${idade} anos, cadastro ${cadastroAtivo}: acesso permitido.`);
  else registrar(`3. ${idade} anos, cadastro ${cadastroAtivo}: acesso negado.`);
}
verificarAcesso(18, true);
verificarAcesso(17, true);
verificarAcesso(18, false);
verificarAcesso(17, false);
document.getElementById("consoleSaida").textContent = respostas.join("\n");
// 4. Saudação no DOM.
document.getElementById("saudar").addEventListener("click", function () {
  const nome = document.getElementById("nome").value.trim();
  const saida = document.getElementById("resultadoNome");
  if (nome === "") saida.textContent = "Informe o nome.";
  else saida.textContent = `Olá, ${nome}!`;
});
// 5. Temperatura: fronteiras de 18 e 28 graus.
document.getElementById("classificar").addEventListener("click", function () {
  const texto = document.getElementById("temperatura").value.trim();
  const saida = document.getElementById("resultadoTemperatura");
  if (texto === "" || !Number.isFinite(Number(texto))) {
    saida.textContent = "Informe uma temperatura válida.";
    return;
  }
  const temperatura = Number(texto);
  if (temperatura < 18) saida.textContent = "Frio";
  else if (temperatura < 28) saida.textContent = "Agradável";
  else saida.textContent = "Quente";
});
// 6. Identificação da nota inválida: implementada em ../laboratorio-media/script.js.
