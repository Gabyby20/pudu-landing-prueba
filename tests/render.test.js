import { describe, it, expect } from 'vitest';
import { renderBanner, renderFeatures, renderServices } from '../src/render.js';
import { banner, features, services, contact } from '../src/config.js';

describe('renderServices', () => {
  it('genera un bloque por servicio, numerado desde 01', () => {
    const html = renderServices(services);
    expect(html.match(/class="service"/g)).toHaveLength(services.length);
    expect(html).toContain('>01<');
  });
  it('escapa el HTML de los títulos para evitar inyección', () => {
    const html = renderServices([{ title: '<script>x</script>', text: 'ok' }]);
    expect(html).not.toContain('<script>');
    expect(html).toContain('&lt;script&gt;');
  });
});

describe('renderFeatures', () => {
  it('devuelve vacío si no hay características', () => {
    expect(renderFeatures([])).toBe('');
  });
  it('incluye el título de cada característica', () => {
    const html = renderFeatures(features);
    for (const f of features) expect(html).toContain(f.title);
  });
});

describe('configuración publicada', () => {
  it('el banner de la demo parte desactivado en main', () => {
    expect(banner.enabled).toBe(false);
    expect(renderBanner(banner)).toBe('');
  });
  it('el contacto tiene correo con formato válido', () => {
    expect(contact.email).toMatch(/^[^@\s]+@[^@\s]+\.[^@\s]+$/);
  });
});
