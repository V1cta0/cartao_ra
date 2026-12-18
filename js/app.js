// Victor Hugo Dos Santos - 17/12/2026 - Turma CSTADS126N2 (2/2026)
// Lógica da experiência de RA do cartão profissional

// ---------- Componente: troca a imagem do bloco a cada toque ----------
// Usado nos blocos "Projetos" e "Formação/Contato"
AFRAME.registerComponent('alternar-imagem', {
  schema: {
    lista: { type: 'array' },   // ids das imagens, ex: #proj1,#proj2
    alturas: { type: 'array' }, // altura (em unidades) de cada imagem
  },

  init: function () {
    this.indice = 0;
    this.el.addEventListener('click', () => {
      // vai para a próxima imagem e volta ao começo quando acaba
      this.indice = (this.indice + 1) % this.data.lista.length;
      this.el.setAttribute('src', this.data.lista[this.indice]);
      this.el.setAttribute('height', parseFloat(this.data.alturas[this.indice]));

      // pequeno "pulo" de escala para o usuário perceber o toque (Scale)
      this.el.setAttribute('animation__toque', {
        property: 'scale',
        from: '0.92 0.92 0.92',
        to: '1 1 1',
        dur: 250,
        easing: 'easeOutBack',
      });
    });
  },
});

// ---------- Eventos de detecção / tracking do cartão ----------
document.addEventListener('DOMContentLoaded', () => {
  const alvo = document.querySelector('#alvo');
  const status = document.querySelector('#status');
  const blocos = document.querySelectorAll('.bloco');

  let perdas = 0; // quantas vezes o tracking foi perdido (ajuda nos testes)

  // targetFound: o MindAR detectou o cartão e começou a rastrear a posição (pose)
  alvo.addEventListener('targetFound', () => {
    status.textContent = `Cartão detectado | perdas: ${perdas}`;
    status.classList.add('found');
    console.log('[RA] targetFound', new Date().toLocaleTimeString());

    // cada bloco "aparece" crescendo (Scale), um depois do outro
    blocos.forEach((bloco, i) => {
      bloco.setAttribute('animation__entrada', {
        property: 'scale',
        from: '0.01 0.01 0.01',
        to: '1 1 1',
        dur: 500,
        delay: i * 120,
        easing: 'easeOutBack',
      });
    });
  });

  // targetLost: o cartão saiu da câmera ou o tracking falhou
  alvo.addEventListener('targetLost', () => {
    perdas++;
    status.textContent = `Procurando o cartão... | perdas: ${perdas}`;
    status.classList.remove('found');
    console.log('[RA] targetLost', new Date().toLocaleTimeString());
  });
});
