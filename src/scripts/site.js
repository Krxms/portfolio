import 'lenis/dist/lenis.css';

// Reflet du verre : la position du pointeur alimente --mx / --my sur la surface survolée.
if (window.matchMedia('(hover: hover)').matches) {
  document.addEventListener('pointermove', (e) => {
    const el = e.target.closest && e.target.closest('[data-glow]');
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', (e.clientX - r.left) + 'px');
    el.style.setProperty('--my', (e.clientY - r.top) + 'px');
  });
}


// Survol « encre » (bouton principal de la Hero) : la tache de matière part de l'endroit où le pointeur entre, et se retire vers
// l'endroit où il sort. Le script ne fait que noter ces deux points (--ox / --oy) ; l'animation est en CSS (cta.css).
if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
  document.querySelectorAll('[data-ink]').forEach((el) => {
    const mark = (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--ox', e.clientX - r.left + 'px');
      el.style.setProperty('--oy', e.clientY - r.top + 'px');
    };
    el.addEventListener('pointerenter', mark);
    el.addEventListener('pointerleave', mark);
  });
}

// Défilement fluide (Lenis) : la molette glisse avec de l'inertie au lieu de sauter de cran en cran. Souris et pavé tactile seulement :
// le tactile garde le défilement natif (le plus fidèle au doigt), et rien du tout avec « réduire les animations ». La bibliothèque n'est
// donc téléchargée et exécutée que sur les appareils à pointeur fin : un téléphone ne la charge pas et ne fait tourner aucune boucle pour
// elle. Les scènes de scenes.js lisent déjà la position à chaque image : elles suivent sans rien changer.
const isLow = () => document.documentElement.getAttribute('data-perf') === 'low';

if (!isLow() && !window.matchMedia('(prefers-reduced-motion: reduce)').matches && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
  import('lenis').then(({ default: Lenis }) => {
    const root = document.documentElement;
    const lenis = new Lenis({
      lerp: 0.14, // inertie : plus petit = plus de glisse (0.09 traînait trop, 0.24 était presque sec)
      wheelMultiplier: 1.15,
      smoothWheel: true,
      anchors: { offset: -96 }, // les liens vers une ancre (#qui-suis-je) glissent aussi, sous l'en-tête
    });
    window.__lenis = lenis;
    // La boucle ne tourne que pendant une glisse : elle démarre à chaque défilement lancé par Lenis (molette, ancre, scrollTo, qui
    // passent tous par scrollTo) et s'arrête dès que la position est atteinte. Au repos, plus aucune image n'est calculée pour Lenis.
    // (le défilement natif, barre de défilement ou clavier, n'a pas besoin de la boucle)
    let rafId = 0;
    const loop = (time) => {
      rafId = 0;
      if (isLow()) return;
      lenis.raf(time);
      if (lenis.animate.isRunning) rafId = requestAnimationFrame(loop);
    };
    const wake = () => {
      if (rafId || isLow()) return;
      lenis.time = 0; // repart sans rattraper le temps passé au repos (sinon la première image sauterait à l'arrivée)
      rafId = requestAnimationFrame(loop);
    };
    const scrollTo = lenis.scrollTo.bind(lenis);
    lenis.scrollTo = (...args) => {
      scrollTo(...args);
      wake();
    };

    // le défilement s'arrête quand la page est verrouillée : menu ouvert
    const sync = () => {
      if (root.hasAttribute('data-nav-open')) lenis.stop();
      else lenis.start();
    };
    new MutationObserver(sync).observe(root, { attributes: true, attributeFilter: ['data-nav-open'] });
    sync();
  });
}

// Carrousel des niveaux (.cs-lv-list) : quand il défile (téléphone), il devient une zone atteignable au clavier (tabindex, nom accessible) ;
// quand tout tient à l'écran (ordinateur), il reste hors de l'ordre de tabulation.
(() => {
  const lists = document.querySelectorAll('.cs-lv-list');
  if (!lists.length) return;
  const fit = () =>
    lists.forEach((el) => {
      if (el.scrollWidth > el.clientWidth + 1) {
        el.setAttribute('tabindex', '0');
        el.setAttribute('aria-label', 'Niveaux d’autonomie');
      } else {
        el.removeAttribute('tabindex');
        el.removeAttribute('aria-label');
      }
    });
  fit();
  addEventListener('resize', fit);
  addEventListener('load', fit);
})();

// Réglette commune des niveaux (mobile, page Création) : le curseur suit le défilement du carrousel qui la suit (--p, de 0 à 1, la première
// et la dernière carte étant centrées aux deux bouts) et le cran de la carte centrée est marqué (aria-current). Elle se manie aussi : chaque
// cran amène sa carte au centre, et le curseur se fait glisser au pouce, les cartes défilant au même rythme ; au lâcher, la carte la plus
// proche vient se centrer.
(() => {
  document.querySelectorAll('[data-lv-scale]').forEach((scale) => {
    const list = scale.nextElementSibling;
    const track = scale.querySelector('.cs-lv-scale-track');
    if (!list || !track) return;
    const cards = [...list.querySelectorAll(':scope > li')];
    const stops = [...scale.querySelectorAll('.cs-lv-scale-stop')];
    const calm = matchMedia('(prefers-reduced-motion: reduce)');
    const clamp01 = (v) => Math.min(1, Math.max(0, v));
    const span = () => list.scrollWidth - list.clientWidth;
    let queued = false;
    const update = () => {
      queued = false;
      const max = span();
      const p = max > 0 ? clamp01(list.scrollLeft / max) : 0;
      track.style.setProperty('--p', p.toFixed(4));
      const at = Math.round(p * (stops.length - 1));
      stops.forEach((b, i) => (i === at ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current')));
    };
    const goTo = (i) => {
      const c = cards[i];
      if (!c) return;
      const r = c.getBoundingClientRect();
      const box = list.getBoundingClientRect();
      const delta = r.left + r.width / 2 - (box.left + list.clientWidth / 2);
      list.scrollTo({ left: list.scrollLeft + delta, behavior: calm.matches ? 'auto' : 'smooth' });
    };
    const pAt = (x) => {
      const r = track.getBoundingClientRect();
      return clamp01((x - r.left) / r.width);
    };
    list.addEventListener('scroll', () => {
      if (!queued) {
        queued = true;
        requestAnimationFrame(update);
      }
    }, { passive: true });
    addEventListener('resize', update);

    // le glissé : au-delà de 4px de mouvement horizontal, la réglette prend la main sur le carrousel (aimantation coupée le temps du geste)
    let drag = null;
    let swallowClick = false;
    track.addEventListener('pointerdown', (e) => {
      if (e.button > 0) return;
      drag = { id: e.pointerId, x: e.clientX, moved: false };
    });
    track.addEventListener('pointermove', (e) => {
      if (!drag || e.pointerId !== drag.id) return;
      if (!drag.moved) {
        if (Math.abs(e.clientX - drag.x) < 4) return;
        drag.moved = true;
        try {
          track.setPointerCapture(e.pointerId);
        } catch {
          /* pointeur déjà relâché */
        }
        list.style.scrollSnapType = 'none';
        list.style.scrollBehavior = 'auto';
        scale.classList.add('is-drag');
      }
      list.scrollLeft = pAt(e.clientX) * span();
    });
    const release = (e) => {
      if (!drag || e.pointerId !== drag.id) return;
      const { moved } = drag;
      drag = null;
      if (moved) {
        swallowClick = true;
        setTimeout(() => (swallowClick = false), 0);
        scale.classList.remove('is-drag');
        list.style.scrollSnapType = '';
        list.style.scrollBehavior = '';
        goTo(Math.round(pAt(e.clientX) * (cards.length - 1)));
      } else if (e.type === 'pointerup' && !e.target.closest('.cs-lv-scale-stop')) {
        // un toucher sur la rainure, entre deux crans : la carte la plus proche
        goTo(Math.round(pAt(e.clientX) * (cards.length - 1)));
      }
    };
    track.addEventListener('pointerup', release);
    track.addEventListener('pointercancel', release);
    stops.forEach((b, i) =>
      b.addEventListener('click', (e) => {
        if (swallowClick) return e.preventDefault();
        goTo(i);
      }),
    );
    update();
  });
})();
