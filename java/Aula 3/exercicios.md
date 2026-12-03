# Exercícios de fixação — Aula 3

## 1. Localização no DOM

```javascript
 document.querySelector('#titulo');
 document.querySelector('#resultado');
 document.querySelector('#resultado').textContent = 'Teste do DOM';
```

O método querySelector seleciona o elemento pelo ID. A propriedade textContent altera o texto exibido na página. O teste exibiu a mensagem `Teste do DOM`.

## 2. Evento de clique

Botão temporário:

```html
<button id="teste" type="button">Teste</button>
```

```javascript
const teste = document.querySelector('#teste');
teste.addEventListener('click', function () {
  console.log('Clique detectado!');
});
```

Ao clicar, a mensagem `Clique detectado!` apareceu no console. O botão temporário foi removido da aplicação final.

## 3. Conversão de tipos

| Expressão | Resultado |
|---|---|
| `typeof '8'` | `string` |
| `typeof Number('8')` | `number` |
| `'8' + '7'` | `'87'` |
| `Number('8') + Number('7')` | `15` |

A conversão é necessária porque os campos HTML retornam texto. Sem converter, o operador + pode concatenar os valores em vez de somá-los.

## 4. Validação

| Entrada | Mensagem obtida | Condição |
|---|---|---|
| Nota 11 | Use notas entre 0 e 10. | `if (invalida)` |
| Nota -1 | Use notas entre 0 e 10. | `if (invalida)` |
| Nome vazio | Preencha todos os campos. | `if (!estudante ... )` |

A variável invalida verifica se alguma nota não é um número finito ou está fora do intervalo permitido.

## 5. Limites da classificação

| Notas | Média | Situação |
|---|---:|---|
| 5, 5, 5 | 5.0 | Recuperação |
| 7, 7, 7 | 7.0 | Aprovado |
| 4, 4, 4 | 4.0 | Reprovado |

A ordem importa porque uma média maior ou igual a 7 também é maior ou igual a 5. A condição de aprovação precisa ser verificada primeiro.

## 6. Melhoria da experiência

Foi incluída a instrução "Digite notas entre 0 e 10." abaixo do título. O botão passou a ter fundo azul escuro com texto branco. O teste com Tab percorreu nome, nota 1, nota 2, nota 3 e botão de cálculo. O resultado permaneceu legível.

## Reflexão final

- Entrada: `const estudante = nome.value.trim();` lê o nome digitado.
- Decisão: `if (media >= 7) return 'Aprovado';` verifica a condição de aprovação.
- Saída: `resultado.textContent = ...` apresenta a média e a situação na página.
