// Scripts communs aux pages d’étude de cas (/projets/…) : logo animé, vidéo, site qui défile, bande d’images, agrandissement.
// Chaque bloc ne fait rien quand ses éléments sont absents de la page.

// ---------- Commun ----------
const wide = matchMedia('(min-width: 901px)');
const still = matchMedia('(prefers-reduced-motion: reduce)');
const pinned = () => wide.matches && !still.matches;

// ---------- Le logo animé ----------
// Le SVG porte sa propre animation, qui démarre au chargement de l'image : on ne la charge donc que quand la tuile est à l'écran. On
// réchauffe le cache un peu avant (fetch, qui ne crée pas d'image et ne lance donc pas l'animation hors champ). Les animations gardent
// leur dernière image : une fois jouée, le logo reste posé.
const logoFig = document.querySelector<HTMLElement>('[data-logo-anim]');
const logoBox = logoFig?.querySelector<HTMLElement>('.pj-id-logo-box');
if (logoFig && logoBox && !still.matches && 'IntersectionObserver' in window) {
  const url = logoFig.dataset.logoAnim!;
  logoFig.classList.add('is-armed');
  const warm = new IntersectionObserver(
    ([e]) => {
      if (!e.isIntersecting) return;
      warm.disconnect();
      fetch(url).catch(() => {});
    },
    { rootMargin: '800px 0px' },
  );
  const play = new IntersectionObserver(
    ([e]) => {
      if (!e.isIntersecting) return;
      play.disconnect();
      const img = new Image();
      img.alt = '';
      img.decoding = 'async';
      img.onerror = () => logoFig.classList.remove('is-armed');
      img.src = url;
      logoBox.append(img);
    },
    { threshold: 0.5 },
  );
  warm.observe(logoFig);
  play.observe(logoFig);
}
const lenisTo = (top: number) => {
  const lenis = (window as unknown as { __lenis?: { scrollTo: (y: number, o?: object) => void } }).__lenis;
  if (lenis) lenis.scrollTo(top, { duration: 1.1 });
  else scrollTo({ top, behavior: still.matches ? 'auto' : 'smooth' });
};
const onScroll = (fn: () => void) => {
  let ticking = false;
  addEventListener(
    'scroll',
    () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        fn();
      });
    },
    { passive: true },
  );
};

// ---------- Dans Figma ----------
// La vidéo démarre quand la fenêtre est à l'écran et s'arrête quand elle n'y est plus. Le fil d'Ariane et la légende
// suivent le plan en cours. « Réduire les animations » : pas de lecture automatique (l'image fixe reste), le bouton lance la vidéo à la demande.
const reelEl = document.querySelector<HTMLElement>('[data-reel]');
const reelVideo = reelEl?.querySelector<HTMLVideoElement>('[data-reel-video]');
if (reelEl && reelVideo) {
  const crumb = reelEl.querySelector<HTMLElement>('[data-reel-crumb]');
  const toggle = reelEl.querySelector<HTMLButtonElement>('[data-reel-toggle]');
  // Deux réglages propres à chaque page, lus sur l'élément [data-reel] : la durée de la boucle en secondes (data-reel-duration) et les
  // libellés du fil d'Ariane, en JSON [[début en secondes, libellé], …] (data-reel-texts).
  const duration = Number(reelEl.dataset.reelDuration) || 0;
  const texts: [number, string][] = JSON.parse(reelEl.dataset.reelTexts || '[]');
  let shown = -1;
  let userPaused = false;
  let visible = false;
  const sync = () => {
    if (!crumb || !texts.length) return;
    const t = duration ? reelVideo.currentTime % duration : reelVideo.currentTime;
    let k = 0;
    texts.forEach((x, i) => {
      if (t >= x[0]) k = i;
    });
    if (k === shown) return;
    shown = k;
    crumb.textContent = texts[k][1];
  };
  const label = () => {
    if (!toggle) return;
    const playing = !reelVideo.paused;
    toggle.setAttribute('aria-label', playing ? 'Mettre en pause la vidéo' : 'Lire la vidéo');
    toggle.classList.toggle('is-paused', !playing);
  };
  // Aucun octet de vidéo n'est demandé avant la première lecture. Sur téléphone (écran étroit ou économiseur de données), c'est la version
  // légère (720 px, 24 i/s, environ 0,7 Mo au lieu de 4,4 Mo) ; avec l'économiseur de données ou une connexion lente, rien ne démarre seul.
  const conn = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
  const lean = matchMedia('(max-width: 700px)').matches || !!conn?.saveData;
  const slow = !!conn && (!!conn.saveData || /(^|-)2g$|3g/.test(conn.effectiveType || ''));
  const load = () => {
    if (reelVideo.getAttribute('src')) return;
    reelVideo.src = (lean && reelVideo.dataset.srcMobile) || reelVideo.dataset.src || '';
  };
  const play = () => {
    load();
    return reelVideo.play().catch(() => {});
  };
  reelVideo.addEventListener('timeupdate', sync);
  reelVideo.addEventListener('play', label);
  reelVideo.addEventListener('pause', label);
  toggle?.addEventListener('click', () => {
    if (reelVideo.paused) {
      userPaused = false;
      play();
    } else {
      userPaused = true;
      reelVideo.pause();
    }
  });
  new IntersectionObserver(
    (entries) => {
      visible = entries[entries.length - 1].isIntersecting;
      if (visible && !userPaused && !still.matches && !slow) play();
      if (!visible) reelVideo.pause();
    },
    { threshold: 0.35 },
  ).observe(reelVideo);
  label();
}

// ---------- Le site, de haut en bas ----------
// Les repères sont des hauteurs dans les captures d'origine (1200 px de large pour l'ordinateur, 600 px pour le téléphone) : le haut de
// chaque partie de la page. Entre deux repères, la position du téléphone est interpolée depuis celle de l'écran principal, pour que les
// deux montrent toujours la même partie. L'écran principal est l'ordinateur, ou le téléphone quand l'ordinateur est masqué (petits écrans).
const visit = document.querySelector<HTMLElement>('[data-visit]');
if (visit) {
  const pin = visit.firstElementChild as HTMLElement;
  const steps = [...visit.querySelectorAll<HTMLButtonElement>('[data-visit-step]')];
  const layers = [
    { view: visit.querySelector<HTMLElement>('[data-visit-view="desk"]')!, natW: 1200, natH: 5951, keys: [0, 820, 1860, 2700, 4900] },
    { view: visit.querySelector<HTMLElement>('[data-visit-view="mob"]')!, natW: 600, natH: 12095, keys: [0, 1670, 4400, 6640, 9875] },
  ].map((l) => ({ ...l, img: l.view.querySelector<HTMLImageElement>('img')! }));

  // pour un calque : facteur d'échelle (px affichés par px d'origine) et course maximale, en px d'origine
  const geo = (l: (typeof layers)[number]) => {
    const k = l.view.clientWidth / l.natW;
    return { k, max: k > 0 ? Math.max(0, l.natH - l.view.clientHeight / k) : 0 };
  };
  // interpolation par morceaux entre deux suites de repères (fermées par la course maximale de chacun)
  const mapY = (y: number, from: number[], to: number[]) => {
    for (let i = 1; i < from.length; i++) {
      if (y <= from[i]) {
        const t = (y - from[i - 1]) / Math.max(1, from[i] - from[i - 1]);
        return to[i - 1] + t * (to[i] - to[i - 1]);
      }
    }
    return to[to.length - 1];
  };

  let cur = -1;
  const mark = (k: number) => {
    if (k === cur) return;
    cur = k;
    steps.forEach((b, i) => b.setAttribute('aria-pressed', String(i === k)));
  };

  // place les deux écrans pour une position y (px d'origine) de l'écran principal
  const place = (y: number) => {
    const g = layers.map(geo);
    const main = g[0].k > 0 ? 0 : 1;
    const ends = layers.map((l, i) => [...l.keys.filter((v) => v < g[i].max), g[i].max]);
    layers.forEach((l, i) => {
      if (g[i].k === 0) return;
      let yi = y;
      if (i !== main) {
        // les repères communs aux deux suites (même nombre de points des deux côtés)
        const n = Math.min(ends[main].length, ends[i].length);
        const a = [...ends[main].slice(0, n - 1), g[main].max];
        const b = [...ends[i].slice(0, n - 1), g[i].max];
        yi = mapY(y, a, b);
      }
      l.img.style.transform = `translate3d(0, ${(-yi * g[i].k).toFixed(1)}px, 0)`;
    });
    const keys = layers[main].keys;
    let k = 0;
    keys.forEach((v, i) => {
      if (y >= Math.min(v, g[main].max) - 24) k = i;
    });
    mark(k);
  };

  const run = () => visit.offsetHeight - pin.offsetHeight;
  const progress = () => {
    const r = run();
    return r > 0 ? Math.min(1, Math.max(0, -visit.getBoundingClientRect().top / r)) : 0;
  };
  const mainGeo = () => {
    const g = layers.map(geo);
    return g[0].k > 0 ? { i: 0, ...g[0] } : { i: 1, ...g[1] };
  };
  const update = () => {
    if (still.matches) return;
    place(progress() * mainGeo().max);
  };

  steps.forEach((b, i) => {
    b.addEventListener('click', () => {
      const m = mainGeo();
      const y = Math.min(layers[m.i].keys[i], m.max);
      if (still.matches) {
        // sans animation : chaque écran défile lui-même jusqu'à la partie choisie
        layers.forEach((l, j) => {
          const g = geo(l);
          if (g.k > 0) l.view.scrollTop = Math.min(l.keys[i], g.max) * g.k;
        });
        return mark(i);
      }
      const p = m.max > 0 ? y / m.max : 0;
      lenisTo(visit.getBoundingClientRect().top + scrollY + p * run());
    });
  });

  const mode = () => {
    visit.classList.toggle('is-pinned', !still.matches);
    layers.forEach((l) => (l.img.style.transform = ''));
    update();
  };
  onScroll(update);
  addEventListener('resize', update);
  layers.forEach((l) => l.img.addEventListener('load', update, { once: true }));
  still.addEventListener('change', mode);
  mode();
}

// ---------- Les imprimés : une bande à défilement latéral natif ----------
// Le défilement vertical de la page passe par-dessus la bande (rien n’est épinglé). Dans la bande : molette latérale, trackpad ou doigt
// (natifs), ou saisir et tirer à la souris ; un glissement n’ouvre pas l’agrandissement.
const strip = document.querySelector<HTMLElement>('[data-strip]');
const stripScroll = strip?.querySelector<HTMLElement>('[data-strip-scroll]');
let dragged = false;
if (stripScroll) {
  let down = false;
  let startX = 0;
  let startLeft = 0;
  let lastX = 0;
  let lastT = 0;
  let vel = 0; // px par ms, dans le sens du défilement
  let raf = 0;
  const stop = () => {
    cancelAnimationFrame(raf);
    raf = 0;
  };
  // inertie : la vitesse du geste décroît de façon exponentielle (même sensation que le défilement vertical)
  const glide = () => {
    let prev = performance.now();
    const step = (now: number) => {
      const dt = Math.min(48, now - prev);
      prev = now;
      const before = stripScroll.scrollLeft;
      stripScroll.scrollLeft = before + vel * dt;
      vel *= Math.pow(0.94, dt / 16);
      if (Math.abs(vel) < 0.03 || stripScroll.scrollLeft === before) {
        stripScroll.classList.remove('is-grabbing');
        raf = 0;
        return;
      }
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
  };
  stripScroll.addEventListener('pointerdown', (e) => {
    stop();
    stripScroll.classList.remove('is-grabbing');
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    down = true;
    dragged = false;
    startX = lastX = e.clientX;
    lastT = performance.now();
    vel = 0;
    startLeft = stripScroll.scrollLeft;
  });
  stripScroll.addEventListener('wheel', stop, { passive: true });
  addEventListener('pointermove', (e) => {
    if (!down) return;
    const dx = e.clientX - startX;
    if (Math.abs(dx) > 5) {
      dragged = true;
      stripScroll.classList.add('is-grabbing');
    }
    if (dragged) {
      stripScroll.scrollLeft = startLeft - dx;
      const now = performance.now();
      const dt = Math.max(1, now - lastT);
      // moyenne glissante : un geste court et net garde sa vitesse
      vel = 0.7 * ((lastX - e.clientX) / dt) + 0.3 * vel;
      lastX = e.clientX;
      lastT = now;
    }
  });
  const release = () => {
    if (!down) return;
    down = false;
    // pas d’élan si la souris est restée immobile avant le relâchement
    if (dragged && performance.now() - lastT < 80 && Math.abs(vel) > 0.05) glide();
    else stripScroll.classList.remove('is-grabbing');
  };
  addEventListener('pointerup', release);
  addEventListener('pointercancel', release);
}

// ---------- Clair / Sombre ----------
// Sur une page qui montre des écrans dans leurs deux thèmes : un interrupteur ([data-theme-switch]) règle l'attribut data-theme de sa section
// (le CSS fait le fondu d'une capture à l'autre) et la face que l'agrandissement ouvrira (data-face de chaque pièce : 0 clair, 1 sombre).
// L'agrandissement renvoie le choix fait dans sa barre par l'événement « theme:set », pour que la page et lui restent d'accord.
document.querySelectorAll<HTMLElement>('[data-theme-switch]').forEach((sw) => {
  const scope = sw.closest<HTMLElement>('[data-theme]');
  if (!scope) return;
  const btns = [...sw.querySelectorAll<HTMLButtonElement>('[data-theme-set]')];
  const set = (theme: string) => {
    scope.dataset.theme = theme;
    btns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.themeSet === theme)));
    scope.querySelectorAll<HTMLElement>('[data-zoom]').forEach((z) => (z.dataset.face = theme === 'sombre' ? '1' : '0'));
  };
  btns.forEach((b) => b.addEventListener('click', () => set(b.dataset.themeSet ?? 'clair')));
  scope.addEventListener('theme:set', (e) => set((e as CustomEvent<string>).detail));
});

// ---------- L'agrandissement ----------
// La pièce s'ouvre depuis sa vignette (elle grandit jusqu'à sa place), sur le papier du site flouté. Recto et verso pour les pièces
// doubles ; précédente et suivante pour parcourir tous les livrables sans refermer.
const lb = document.querySelector<HTMLDialogElement>('#pj-lb');
const lbStage = lb?.querySelector<HTMLElement>('[data-lb-stage]');
const lbCap = lb?.querySelector<HTMLElement>('[data-lb-cap]');
const lbFaces = lb?.querySelector<HTMLElement>('[data-lb-faces]');
const lbCount = lb?.querySelector<HTMLElement>('[data-lb-count]');
// le choix « Recto / Verso » (lbFaces) est facultatif : une page sans pièce à deux faces n'en a pas
if (lb && lbStage && lbCap && lbCount) {
  const items = [...document.querySelectorAll<HTMLButtonElement>('[data-zoom]')];
  const faceBtns = [...(lbFaces?.querySelectorAll<HTMLButtonElement>('[data-lb-face]') ?? [])];
  let idx = 0;
  let face = 0;

  const faceData = (btn: HTMLButtonElement, f: number) =>
    f === 1 && btn.dataset.src2
      ? { src: btn.dataset.src2, alt: btn.dataset.alt2 ?? '', w: btn.dataset.w2, h: btn.dataset.h2 }
      : { src: btn.dataset.src ?? '', alt: btn.dataset.alt ?? '', w: btn.dataset.w, h: btn.dataset.h };

  const render = (from?: DOMRect) => {
    const btn = items[idx];
    const d = faceData(btn, face);
    const im = document.createElement('img');
    im.alt = d.alt;
    if (d.w && d.h) {
      im.width = Number(d.w);
      im.height = Number(d.h);
    }
    // la vignette déjà chargée sert d'aperçu immédiat, l'image d'origine la remplace dès qu'elle arrive
    const thumb = btn.querySelectorAll('img')[face];
    im.src = thumb?.currentSrc || d.src;
    const full = new Image();
    full.onload = () => (im.src = d.src);
    full.src = d.src;
    lbStage.replaceChildren(im);

    lbCap.textContent = btn.dataset.cap ?? '';
    lbCount.textContent = `${idx + 1} / ${items.length}`;
    if (lbFaces) lbFaces.hidden = !btn.dataset.src2;
    faceBtns.forEach((b, i) => b.setAttribute('aria-pressed', String(i === face)));

    if (still.matches) return;
    if (from) {
      // de la vignette à sa place : on mesure l'arrivée, puis on part de la vignette
      const to = im.getBoundingClientRect();
      if (to.width > 0) {
        im.style.transformOrigin = '0 0';
        im.animate(
          [
            { transform: `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${from.width / to.width}, ${from.height / to.height})` },
            { transform: 'none' },
          ],
          { duration: 520, easing: 'cubic-bezier(0.2, 0.7, 0.2, 1)' },
        );
      }
    } else {
      im.animate([{ opacity: 0, transform: 'scale(0.97)' }, { opacity: 1, transform: 'none' }], { duration: 320, easing: 'cubic-bezier(0.2, 0.7, 0.2, 1)' });
    }
  };

  // la face montrée à l'ouverture : la première, ou celle que la pièce indique (data-face, réglé par l'interrupteur « Clair / Sombre »)
  const startFace = (i: number) => (items[i].dataset.face === '1' && items[i].dataset.src2 ? 1 : 0);
  const open = (i: number, from?: DOMRect) => {
    idx = i;
    face = startFace(i);
    lb.showModal();
    // le focus va à la boîte elle-même (pas au premier bouton) : flèches et Échap fonctionnent tout de suite
    lb.focus();
    render(from);
  };
  const go = (step: number) => {
    idx = (idx + step + items.length) % items.length;
    face = startFace(idx);
    render();
  };

  items.forEach((btn, i) => {
    btn.setAttribute('aria-label', `Agrandir : ${btn.dataset.cap ?? ''}`);
    btn.setAttribute('aria-haspopup', 'dialog');
    btn.addEventListener('click', (e) => {
      if (dragged) {
        e.preventDefault();
        dragged = false;
        return;
      }
      const img = btn.querySelector('img');
      open(i, img?.getBoundingClientRect());
    });
  });
  faceBtns.forEach((b, i) =>
    b.addEventListener('click', () => {
      if (face === i) return;
      face = i;
      // sur une page à interrupteur « Clair / Sombre », le choix vaut aussi pour la page et pour les pièces suivantes
      items[idx].closest('[data-theme]')?.dispatchEvent(new CustomEvent('theme:set', { detail: i === 1 ? 'sombre' : 'clair' }));
      render();
    }),
  );
  lb.querySelector('[data-lb-prev]')?.addEventListener('click', () => go(-1));
  lb.querySelector('[data-lb-next]')?.addEventListener('click', () => go(1));
  lb.querySelector('[data-lb-close]')?.addEventListener('click', () => lb.close());
  lb.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') go(1);
    if (e.key === 'ArrowLeft') go(-1);
  });
  // un clic sur le papier, à côté de la pièce, ferme
  lb.addEventListener('click', (e) => {
    if (e.target === lb || e.target === lbStage) lb.close();
  });
}
