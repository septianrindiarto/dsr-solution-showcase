// Fill a sentence template such as "Rental of {UNIT} on {DATE} to {DESTINATION}"
// with values, and report tags nobody knows (typos) so an editor can warn the user.

/**
 * @param {string} text      template with {TAG} placeholders
 * @param {Record<string,string>} values  known tags and their values
 * @param {string} [empty]   shown for a known tag without a value
 */
export function fillTemplate(text, values, empty = '-') {
  return String(text ?? '').replace(/\{([A-Z_]{1,30})\}/g, (match, tag) => {
    if (!(tag in values)) return match;                 // unknown: leave as typed
    const v = values[tag];
    return v === undefined || v === null || String(v).trim() === '' ? empty : String(v);
  });
}

/** Tags in `text` that are not in `known` — e.g. ['DTAE'] for a typo. */
export function unknownTags(text, known) {
  const set = new Set(known);
  return [...new Set([...String(text ?? '').matchAll(/\{([A-Z_]{1,30})\}/g)].map((m) => m[1]))]
    .filter((tag) => !set.has(tag));
}
