/* =========================================================================
   lightbox.js — penampil gambar layar penuh (dipakai di semua halaman)
   Panah kiri/kanan, geser di ponsel, Esc atau tombol Tutup untuk keluar.
   ========================================================================= */
import { isReduced, pauseScroll } from './animations.js';

export function initLightbox() {
  const $ = (s) => document.querySelector(s);
  const box = $('#lightbox'); const img = $('#lb-img');
  const lb = { items: [], i: 0, title: '', trigger: null };

  function show(i) {
    lb.i = (i + lb.items.length) % lb.items.length;
    const it = lb.items[lb.i];
    img.classList.add('is-loading');
    img.onload = () => img.classList.remove('is-loading');
    img.src = it.src; img.alt = it.alt || '';
    $('#lb-title').textContent = lb.title;
    $('#lb-alt').textContent = it.alt || '';
    const multi = lb.items.length > 1;
    $('#lb-count').textContent = multi ? `Gambar ${lb.i + 1} dari ${lb.items.length}` : '';
    $('#lb-prev').hidden = !multi; $('#lb-next').hidden = !multi;
    if (multi) { const n = new Image(); n.src = lb.items[(lb.i + 1) % lb.items.length].src; }
  }

  function open(items, i = 0, title = '', trigger = null) {
    Object.assign(lb, { items, title, trigger });
    show(i);
    box.showModal(); pauseScroll(true);
    const g = window.gsap;
    if (g && !isReduced()) g.fromTo(box, { opacity: 0 }, { opacity: 1, duration: 0.3 });
    $('#lb-close').focus({ preventScroll: true });
  }

  box.addEventListener('close', () => { pauseScroll(false); lb.trigger?.focus({ preventScroll: true }); });
  $('#lb-close').addEventListener('click', () => box.close());
  $('#lb-prev').addEventListener('click', () => show(lb.i - 1));
  $('#lb-next').addEventListener('click', () => show(lb.i + 1));
  box.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') show(lb.i - 1);
    if (e.key === 'ArrowRight') show(lb.i + 1);
  });
  box.addEventListener('click', (e) => { if (e.target === box || e.target.classList.contains('lightbox__stage')) box.close(); });
  let sx = null;
  box.addEventListener('pointerdown', (e) => { sx = e.clientX; });
  box.addEventListener('pointerup', (e) => { if (sx !== null && Math.abs(e.clientX - sx) > 50 && lb.items.length > 1) show(lb.i + (e.clientX < sx ? 1 : -1)); sx = null; });

  return { open };
}

/** Markup dialog penampil gambar (disisipkan oleh tiap halaman). */
export const LIGHTBOX_HTML = `
  <dialog class="lightbox" id="lightbox" aria-label="Penampil gambar">
    <figure class="lightbox__figure">
      <div class="lightbox__stage"><img id="lb-img" alt=""><span class="lightbox__spinner" aria-hidden="true"></span></div>
      <figcaption class="lightbox__caption"><span class="lightbox__count" id="lb-count"></span><b id="lb-title"></b><span id="lb-alt"></span></figcaption>
    </figure>
    <button class="icon-btn lightbox__nav lightbox__nav--prev" type="button" id="lb-prev" aria-label="Gambar sebelumnya">←</button>
    <button class="icon-btn lightbox__nav lightbox__nav--next" type="button" id="lb-next" aria-label="Gambar berikutnya">→</button>
    <button class="lightbox__close" type="button" id="lb-close"><span aria-hidden="true">×</span> Tutup</button>
  </dialog>`;
