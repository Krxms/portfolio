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
