// ==========================================================
// script.js: visualizador de imagens com zoom
// ----------------------------------------------------------
// Clicar numa imagem dos projetos abre a versão em alta
// resolução (atributo data-full). Dentro do visualizador:
//   roda do mouse ou pinça ... zoom no ponto indicado
//   arrastar ................ mover a imagem ampliada
//   duplo clique ............ aproximar / voltar ao inteiro
//   + / − / 0 ............... zoom pelo teclado
//   ← / → ................... imagem anterior / próxima
//   Esc ..................... fechar
// ==========================================================
{
  // só as imagens com data-full abrem no zoom (legendas e a tela da plataforma não)
  const imagens = [...document.querySelectorAll('.galeria img[data-full]')];
  let atual = 0;
  let caixa, palco, foto, nivel, aviso;
  let escala = 1, tx = 0, ty = 0, escalaMax = 4;
  const toques = new Map();
  let inicioPinca = null, inicioArraste = null, moveu = false;

  const criar = (tag, cls, txt) => {
    const el = document.createElement(tag);
    if (cls) el.className = cls;
    if (txt) el.textContent = txt;
    return el;
  };

  // limites para a imagem não "fugir" da tela
  const limitar = () => {
    const w = foto.offsetWidth * escala, h = foto.offsetHeight * escala;
    const mx = Math.max(0, (w - palco.clientWidth) / 2 + 16);
    const my = Math.max(0, (h - palco.clientHeight) / 2 + 16);
    tx = Math.min(mx, Math.max(-mx, tx));
    ty = Math.min(my, Math.max(-my, ty));
  };

  const aplicar = () => {
    limitar();
    foto.style.transform = `translate(${tx}px, ${ty}px) scale(${escala})`;
    // nível mostrado em relação ao tamanho real da imagem (100% = pixel original)
    const real = foto.naturalWidth ? (foto.offsetWidth * escala) / foto.naturalWidth : 0;
    nivel.textContent = real ? Math.round(real * 100) + '%' : '';
  };

  // zoom mantendo fixo o ponto (px, py) da tela
  const zoomEm = (nova, px, py) => {
    nova = Math.min(escalaMax, Math.max(1, nova));
    const r = palco.getBoundingClientRect();
    const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    const f = nova / escala;
    tx = (px - cx) - ((px - cx) - tx) * f;
    ty = (py - cy) - ((py - cy) - ty) * f;
    escala = nova;
    if (escala === 1) { tx = 0; ty = 0; }
    aplicar();
  };
  const zoomCentro = (fator) => {
    const r = palco.getBoundingClientRect();
    zoomEm(escala * fator, r.left + r.width / 2, r.top + r.height / 2);
  };

  const calcularMax = () => {
    // permite chegar a 1,5x o tamanho original da imagem
    escalaMax = Math.max(2, (foto.naturalWidth / foto.offsetWidth) * 1.5);
  };

  const mostrar = (i) => {
    atual = (i + imagens.length) % imagens.length;
    const origem = imagens[atual];
    escala = 1; tx = 0; ty = 0;
    foto.alt = origem.alt;
    foto.src = origem.src;                       // versão leve aparece na hora
    aplicar();
    const alta = origem.dataset.full;
    if (alta) {
      aviso.textContent = 'carregando alta resolução…';
      const pre = new Image();
      pre.onload = () => {
        if (imagens[atual] !== origem) return;
        foto.src = alta;
        aviso.textContent = '';
      };
      pre.onerror = () => { aviso.textContent = ''; };
      pre.src = alta;
    }
  };

  const fechar = () => {
    caixa.remove();
    caixa = null;
    document.body.style.overflow = '';
    document.removeEventListener('keydown', teclas);
    imagens[atual].focus?.();
  };

  const teclas = (e) => {
    if (e.key === 'Escape') fechar();
    else if (e.key === '+' || e.key === '=') zoomCentro(1.5);
    else if (e.key === '-') zoomCentro(1 / 1.5);
    else if (e.key === '0') zoomEm(1, 0, 0);
    else if (e.key === 'ArrowRight' && imagens.length > 1) mostrar(atual + 1);
    else if (e.key === 'ArrowLeft' && imagens.length > 1) mostrar(atual - 1);
  };

  const abrir = (i) => {
    caixa = criar('div', 'zoom');
    caixa.setAttribute('role', 'dialog');
    caixa.setAttribute('aria-label', 'imagem ampliada');
    palco = criar('div', 'zoom-palco');
    foto = criar('img');
    foto.draggable = false;
    palco.append(foto);

    aviso = criar('span', 'zoom-aviso');
    nivel = criar('span', 'zoom-nivel');
    const menos = criar('button', '', '−');
    const mais = criar('button', '', '+');
    const inteiro = criar('button', '', 'ver inteira');
    const fecharBtn = criar('button', 'fechar', '×');
    menos.setAttribute('aria-label', 'diminuir zoom');
    mais.setAttribute('aria-label', 'aumentar zoom');
    fecharBtn.setAttribute('aria-label', 'fechar');
    const barra = criar('div', 'zoom-barra');
    barra.append(menos, nivel, mais, inteiro);
    caixa.append(palco, barra, aviso, fecharBtn);

    if (imagens.length > 1) {
      const ant = criar('button', 'seta ant', '←');
      const prox = criar('button', 'seta prox', '→');
      ant.setAttribute('aria-label', 'imagem anterior');
      prox.setAttribute('aria-label', 'próxima imagem');
      ant.onclick = () => mostrar(atual - 1);
      prox.onclick = () => mostrar(atual + 1);
      caixa.append(ant, prox);
    }

    menos.onclick = () => zoomCentro(1 / 1.5);
    mais.onclick = () => zoomCentro(1.5);
    inteiro.onclick = () => zoomEm(1, 0, 0);
    fecharBtn.onclick = fechar;

    foto.addEventListener('load', () => { calcularMax(); aplicar(); });

    // roda do mouse / trackpad
    palco.addEventListener('wheel', (e) => {
      e.preventDefault();
      zoomEm(escala * Math.exp(-e.deltaY * 0.0022), e.clientX, e.clientY);
    }, { passive: false });

    // duplo clique: aproxima no ponto, ou volta ao inteiro
    palco.addEventListener('dblclick', (e) => {
      if (escala > 1.05) zoomEm(1, 0, 0);
      else zoomEm(Math.min(escalaMax, 3), e.clientX, e.clientY);
    });

    // arrastar e pinça (mouse, caneta e dedos)
    palco.addEventListener('pointerdown', (e) => {
      palco.setPointerCapture(e.pointerId);
      toques.set(e.pointerId, { x: e.clientX, y: e.clientY });
      moveu = false;
      if (toques.size === 1) {
        inicioArraste = { x: e.clientX, y: e.clientY, tx, ty };
        foto.classList.add('arrastando');
      } else if (toques.size === 2) {
        const [a, b] = [...toques.values()];
        inicioPinca = { d: Math.hypot(a.x - b.x, a.y - b.y), escala };
        inicioArraste = null;
      }
    });
    palco.addEventListener('pointermove', (e) => {
      if (!toques.has(e.pointerId)) return;
      toques.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (toques.size === 2 && inicioPinca) {
        const [a, b] = [...toques.values()];
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        zoomEm(inicioPinca.escala * (d / inicioPinca.d), (a.x + b.x) / 2, (a.y + b.y) / 2);
        moveu = true;
      } else if (inicioArraste) {
        const dx = e.clientX - inicioArraste.x, dy = e.clientY - inicioArraste.y;
        if (Math.abs(dx) + Math.abs(dy) > 4) moveu = true;
        tx = inicioArraste.tx + dx;
        ty = inicioArraste.ty + dy;
        aplicar();
      }
    });
    const soltar = (e) => {
      toques.delete(e.pointerId);
      if (toques.size < 2) inicioPinca = null;
      if (toques.size === 0) {
        inicioArraste = null;
        foto.classList.remove('arrastando');
      } else if (toques.size === 1) {
        const [p] = [...toques.values()];
        inicioArraste = { x: p.x, y: p.y, tx, ty };
      }
    };
    palco.addEventListener('pointerup', soltar);
    palco.addEventListener('pointercancel', soltar);

    // clicar no fundo escuro (fora da imagem) fecha, se não houve arraste
    palco.addEventListener('click', (e) => {
      if (e.target === palco && !moveu && escala === 1) fechar();
    });

    document.body.append(caixa);
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', teclas);
    mostrar(i);
    fecharBtn.focus();
  };

  imagens.forEach((img, i) => {
    img.tabIndex = 0;
    img.addEventListener('click', () => abrir(i));
    img.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); abrir(i); }
    });
  });

  window.addEventListener('resize', () => { if (caixa) { calcularMax(); aplicar(); } });
}
