// Validacion del manifiesto de addons de Fluxia+.
// El manifiesto describe que ofrece un addon: tipos de contenido y catalogos.
// Inspirado en el modelo de Stremio, simplificado para las necesidades de la app.

export const MANIFEST_VERSION = 1;

export const ADDON_TYPES = ['movie', 'series', 'anime', 'channel'];

function isNonEmptyString(v) {
  return typeof v === 'string' && v.trim().length > 0;
}

/**
 * Valida y normaliza un manifiesto de addon.
 * Devuelve { valid, errors, normalized }.
 * Nunca lanza excepciones: todos los problemas se reportan en errors.
 */
export function validateAddonManifest(manifest) {
  if (!manifest || typeof manifest !== 'object' || Array.isArray(manifest)) {
    return {
      valid: false,
      errors: ['El manifiesto no es un objeto valido'],
      normalized: null,
    };
  }

  const errors = [];

  if (!isNonEmptyString(manifest.id)) {
    errors.push('Falta el campo "id"');
  } else if (!/^[a-zA-Z0-9._-]{3,64}$/.test(manifest.id)) {
    errors.push('El "id" solo admite letras, numeros, puntos, guiones y guion bajo (3 a 64 caracteres)');
  }

  if (!isNonEmptyString(manifest.name)) {
    errors.push('Falta el campo "name"');
  }

  if (!isNonEmptyString(manifest.version)) {
    errors.push('Falta el campo "version"');
  } else if (!/^\d+\.\d+\.\d+$/.test(manifest.version)) {
    errors.push('La "version" debe tener formato semver, por ejemplo 1.0.0');
  }

  if (!Array.isArray(manifest.types) || manifest.types.length === 0) {
    errors.push('"types" debe ser una lista con al menos un tipo');
  } else {
    const invalid = manifest.types.filter((t) => !ADDON_TYPES.includes(t));
    if (invalid.length > 0) {
      errors.push(
        'Tipos no soportados: ' + invalid.join(', ') + '. Soportados: ' + ADDON_TYPES.join(', ')
      );
    }
  }

  if (!Array.isArray(manifest.catalogs) || manifest.catalogs.length === 0) {
    errors.push('"catalogs" debe incluir al menos un catalogo');
  } else {
    manifest.catalogs.forEach((c, i) => {
      if (!c || typeof c !== 'object') {
        errors.push('catalogs[' + i + ']: no es un objeto valido');
        return;
      }
      if (!isNonEmptyString(c.id)) errors.push('catalogs[' + i + ']: falta "id"');
      if (!isNonEmptyString(c.name)) errors.push('catalogs[' + i + ']: falta "name"');
      if (!ADDON_TYPES.includes(c.type)) {
        errors.push('catalogs[' + i + ']: el tipo "' + c.type + '" no esta soportado');
      }
    });
  }

  if (manifest.endpoint != null && isNonEmptyString(manifest.endpoint)) {
    if (!/^https?:\/\//i.test(manifest.endpoint)) {
      errors.push('"endpoint" debe ser una URL http o https');
    }
  }

  if (errors.length > 0) {
    return { valid: false, errors, normalized: null };
  }

  // Manifiesto normalizado: la app siempre trabaja con esta forma.
  const normalized = {
    id: manifest.id.trim(),
    name: manifest.name.trim(),
    version: manifest.version.trim(),
    description: isNonEmptyString(manifest.description) ? manifest.description.trim() : '',
    author: isNonEmptyString(manifest.author) ? manifest.author.trim() : '',
    icon: isNonEmptyString(manifest.icon) ? manifest.icon : null,
    types: manifest.types.slice(),
    catalogs: manifest.catalogs.map((c) => ({
      id: c.id,
      name: c.name,
      type: c.type,
      extra: Array.isArray(c.extra) ? c.extra : [],
    })),
    endpoint: isNonEmptyString(manifest.endpoint) ? manifest.endpoint : null,
    manifestVersion: MANIFEST_VERSION,
  };

  return { valid: true, errors: [], normalized };
}
