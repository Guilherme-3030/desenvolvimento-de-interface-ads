const botao = document.getElementById("calcular");
const saida = document.getElementById("resultado");
botao.addEventListener("click", function () {
  const t1 = document.getElementById("n1").value.trim();
  const t2 = document.getElementById("n2").value.trim();
  const t3 = document.getElementById("n3").value.trim();
  // Exercício 6: identificar o campo com problema.
  if (t1 === "" || t2 === "" || t3 === "") {
    let campo;
    if (t1 === "") campo = "Nota 1";
    else if (t2 === "") campo = "Nota 2";
    else campo = "Nota 3";
    saida.textContent = "Erro: campo vazio (" + campo + ").";
    return;
  }
  const n1 = Number(t1), n2 = Number(t2), n3 = Number(t3);
  if (!Number.isFinite(n1) || n1 < 0 || n1 > 10) {
    saida.textContent = "Erro: Nota 1 fora da faixa de 0 a 10.";
    return;
  } else if (!Number.isFinite(n2) || n2 < 0 || n2 > 10) {
    saida.textContent = "Erro: Nota 2 fora da faixa de 0 a 10.";
    return;
  } else if (!Number.isFinite(n3) || n3 < 0 || n3 > 10) {
    saida.textContent = "Erro: Nota 3 fora da faixa de 0 a 10.";
    return;
  }
  const media = (n1 + n2 + n3) / 3;
  let situacao;
  if (media >= 6) {
    situacao = "Aprovado";
  } else {
    situacao = "Recuperação";
  }
  saida.textContent = `Média ${media.toFixed(2)} — ${situacao}`;
});
