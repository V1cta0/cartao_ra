# Meu Cartão Profissional em Realidade Aumentada

Atividade da Aula 02 de Realidade Aumentada (MindAR + A-Frame + GitHub Pages).
Victor Hugo Dos Santos | 17/12/2026 | CSTADS126N2 (2/2026)

## Como funciona
1. Abra a página publicada no celular e permita a câmera.
2. Aponte para a imagem `assets/images/cartao.png` (impressa ou em outra tela).
3. Os blocos (nome, sobre mim, habilidades, projetos, formação/contato) aparecem em cima do cartão. Toque em "Projetos" e "Formação/Contato" para trocar o conteúdo.

## Estrutura
```
index.html
css/style.css
js/app.js
assets/images/   (cartão e blocos)
assets/targets/targets.mind   (compilado a partir do cartao.png)
REGISTRO_TESTES.md
```

## Rodar local
A câmera só funciona em HTTPS (ou localhost). No computador: `npx serve .` e abrir `http://localhost:3000`. No celular, use o link do GitHub Pages.
