# Registro dos testes de tracking

**Aluno:** Victor Hugo Dos Santos | **Data:** 17/12/2026 | **Turma:** CSTADS126N2 (2/2026)

Mesmo código em todos os testes. O contador "perdas" aparece no topo da tela do app (cada `targetLost`).

| Condição | Hipótese | Resultado (preencher no teste) | Explicação |
|---|---|---|---|
| Visualização normal | Reconhece rápido e os blocos ficam estáveis sobre o cartão. | | O cartão tem muitos detalhes e contraste (trilhas, blocos coloridos), então o MindAR acha muitos pontos de referência. |
| Maior distância | Demora mais para reconhecer e o tracking fica mais instável. | | Com o cartão pequeno na imagem, sobram menos pixels e menos pontos de referência para comparar com o target. |
| Cartão inclinado | Funciona até certo ângulo e perde o tracking em ângulos fortes. | | A perspectiva deforma a imagem e as áreas ficam mais comprimidas, então fica mais difícil casar com o target. |
| Cartão parcialmente coberto | Continua rastreando se ainda sobrar parte visível com detalhes. | | O tracking usa vários pontos da imagem. Se o suficiente ficar visível, a pose ainda é calculada. |
| Iluminação reduzida | Piora o reconhecimento, com mais perdas. | | Pouca luz gera ruído e baixo contraste na câmera, e os pontos de referência somem. |

## Questão de análise

**Por que o desempenho pode mudar mesmo com o código exatamente igual?**

Porque o código só define o que mostrar. Quem decide se o cartão é reconhecido é a imagem que a câmera captura, e essa imagem muda com a distância, o ângulo, a luz, o foco e o quanto do cartão aparece. O MindAR compara pontos de referência da imagem da câmera com os do arquivo `.mind`. Se a imagem chega pior (pequena, escura, borrada ou deformada), a comparação falha mais, mesmo sem mudar nenhuma linha de código.

## Conclusão (ajustar depois dos testes)

(escrever aqui o que realmente aconteceu e como o cartão poderia melhorar, por exemplo, mais contraste ou detalhes nas regiões que ficaram fracas.)
