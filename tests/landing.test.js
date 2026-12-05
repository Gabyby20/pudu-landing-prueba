import { describe, it, expect } from 'vitest';
import { formatVersion } from '../src/version.js';
import { renderBanner, renderFeatures } from '../src/render.js';
import { company, features, services, contact } from '../src/config.js';

describe('versión', () => {
  it('usa "dev" si no hay versión', () => {
    expect(formatVersion('')).toBe('dev');
    expect(formatVersion(undefined)).toBe('dev');
  });
  it('conserva la versión recibida sin espacios sobrantes', () => {
    expect(formatVersion('  v1.2.0-3-gabc123 ')).toBe('v1.2.0-3-gabc123');
  });
});

describe('banner', () => {
  it('no muestra nada si está deshabilitado', () => {
    expect(renderBanner({ enabled: false, text: 'x' })).toBe('');
  });
  it('muestra el texto escapado si está habilitado', () => {
    const html = renderBanner({ enabled: true, text: '<b>Hola</b>' });
    expect(html).toContain('class="banner"');
    expect(html).toContain('&lt;b&gt;Hola&lt;/b&gt;');
  });
});

describe('contenido de la empresa', () => {
  it('incluye nombre, servicios y contacto', () => {
    expect(company.name).toBe('Pudú Games');
    expect(services.length).toBeGreaterThan(0);
    expect(contact.email).toContain('@');
  });
  it('renderiza una tarjeta por cada característica', () => {
    const html = renderFeatures(features);
    expect(html.match(/class="card"/g)).toHaveLength(features.length);
  });
});
