// Normaliza el texto de versión que se muestra en el pie de página.
export function formatVersion(raw) {
  const value = String(raw ?? '').trim();
  return value === '' ? 'dev' : value;
}
