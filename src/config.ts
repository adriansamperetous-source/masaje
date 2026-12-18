// Cambia aquí el nombre de la web y, cuando quieras, añade secciones.
export const SITIO = {
  nombre: 'Masaje',
  descripcion: 'Artículos con texto, fotos y vídeo.',
};

// Para activar secciones, escribe sus nombres aquí. Ejemplo: ['Historia', 'Reseñas']
// Luego añade  seccion: Historia  en los artículos que quieras. Por ahora, sin secciones.
export const SECCIONES: string[] = [];

export const slug = (s: string) =>
  s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
