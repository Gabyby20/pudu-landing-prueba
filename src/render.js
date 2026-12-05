// Funciones puras que generan el HTML a partir de la configuración.
// Están separadas de main.js para poder probarlas sin navegador.

const escapeHtml = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

export function renderBanner(banner) {
  if (!banner || !banner.enabled) return '';
  return `<div class="banner" role="status">${escapeHtml(banner.text)}</div>`;
}

export function renderFeatures(features) {
  return features
    .map(
      (f) => `
      <article class="card">
        <div class="card__icon" aria-hidden="true">${f.icon}</div>
        <h3>${escapeHtml(f.title)}</h3>
        <p>${escapeHtml(f.text)}</p>
      </article>`,
    )
    .join('');
}

export function renderServices(services) {
  return services
    .map(
      (s, i) => `
      <article class="service">
        <span class="service__n">0${i + 1}</span>
        <div>
          <h3>${escapeHtml(s.title)}</h3>
          <p>${escapeHtml(s.text)}</p>
        </div>
      </article>`,
    )
    .join('');
}
