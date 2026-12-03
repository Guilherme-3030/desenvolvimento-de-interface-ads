# Registro de testes — Aula 3

Testes executados no Chromium, com o conteúdo dos arquivos HTML, CSS e JS carregado na página de teste e cliques reais no botão. O ambiente bloqueia a navegação file://, por isso os conteúdos foram integrados somente durante a execução dos testes. Os arquivos entregues permanecem separados.

| Caso | Dados de entrada | Esperado | Obtido | Status |
|---|---|---|---|---|
| 1 — Nome vazio | Nome vazio; 8, 7, 9 | Preencha todos os campos. | Preencha todos os campos. | Passou |
| 2 — Nota não numérica | Mariana; abc, 7, 9 | Use notas entre 0 e 10. | Use notas entre 0 e 10. | Passou |
| 3 — Nota negativa | Mariana; -1, 7, 9 | Use notas entre 0 e 10. | Use notas entre 0 e 10. | Passou |
| 4 — Limite recuperação | Mariana; 5, 5, 5 | Mariana: média 5.0. Situação: Recuperação. | Mariana: média 5.0. Situação: Recuperação. | Passou |
| 5 — Limite aprovação | Mariana; 7, 7, 7 | Mariana: média 7.0. Situação: Aprovado. | Mariana: média 7.0. Situação: Aprovado. | Passou |
| 6 — Reprovação | Mariana; 4, 4, 4 | Mariana: média 4.0. Situação: Reprovado. | Mariana: média 4.0. Situação: Reprovado. | Passou |
| 7 — Nota acima de 10 | Mariana; 11, 7, 9 | Use notas entre 0 e 10. | Use notas entre 0 e 10. | Passou |
| 8 — Nota vazia | Mariana; 8, vazio, 9 | Preencha todos os campos. | Preencha todos os campos. | Passou |
| 9 — Exemplo válido | Mariana; 8, 7, 9 | Mariana: média 8.0. Situação: Aprovado. | Mariana: média 8.0. Situação: Aprovado. | Passou |
| 10 — Notas zero | Mariana; 0, 0, 0 | Mariana: média 0.0. Situação: Reprovado. | Mariana: média 0.0. Situação: Reprovado. | Passou |
| 11 — Notas máximas | Mariana; 10, 10, 10 | Mariana: média 10.0. Situação: Aprovado. | Mariana: média 10.0. Situação: Aprovado. | Passou |

## Resultado geral

- 11 testes de formulário executados e aprovados.
- Teste de entrada não numérica realizado alterando temporariamente o tipo do campo para text, conforme o roteiro. O arquivo HTML final mantém type="number".
- DOM, evento de clique, conversão, funções e navegação por Tab também verificados.
- Nenhum erro JavaScript capturado durante os testes.
- Evidências: imagens teste-01.png a teste-11.png na pasta evidencias.
