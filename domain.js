export const ENTRY_TYPES = Object.freeze(['item', 'link', 'note']);

const typeLabels = Object.freeze({ item: 'Item', link: 'Link', note: 'Note' });

export function isItemImage(value) {
  return typeof value === 'string' && value.length <= 600000 &&
    /^data:image\/(?:webp|jpeg|png);base64,[A-Za-z0-9+/]+={0,2}$/.test(value);
}

export function labelForType(type) {
  return typeLabels[type] || 'Entry';
}

export function normalizeTags(value) {
  const values = Array.isArray(value) ? value : String(value || '').split(',');
  const tags = values
    .map((tag) => String(tag).trim().replace(/^#/, ''))
    .filter(Boolean);
  return [...new Set(tags.map((tag) => tag.toLocaleLowerCase()))];
}

export function validateEntry(input) {
  if (!ENTRY_TYPES.includes(input.type)) return 'Choose Item, Link, or Note.';
  if (!String(input.title || '').trim()) return 'Add a title.';
  if (input.type === 'item' && !String(input.location || '').trim()) {
    return 'Add where this item is stored.';
  }
  if (input.type === 'item' && input.image && !isItemImage(input.image)) {
    return 'Choose a supported image that fits in local storage.';
  }
  if (input.type === 'link') {
    try {
      const url = new URL(String(input.url || '').trim());
      if (!['http:', 'https:'].includes(url.protocol)) return 'Use an http or https link.';
    } catch {
      return 'Enter a valid web link.';
    }
  }
  return '';
}

function makeId() {
  if (globalThis.crypto?.randomUUID) return globalThis.crypto.randomUUID();
  return `entry-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

export function createEntry(input, now = new Date().toISOString()) {
  const error = validateEntry(input);
  if (error) throw new Error(error);

  return {
    id: makeId(),
    type: input.type,
    title: String(input.title).trim(),
    location: input.type === 'item' ? String(input.location || '').trim() : '',
    image: input.type === 'item' ? input.image || '' : '',
    url: input.type === 'link' ? String(input.url || '').trim() : '',
    details: String(input.details || '').trim(),
    tags: normalizeTags(input.tags),
    createdAt: now,
    updatedAt: now,
  };
}

export function updateEntry(previous, input, now = new Date().toISOString()) {
  const error = validateEntry(input);
  if (error) throw new Error(error);
  const next = createEntry(input, now);
  return { ...next, id: previous.id, createdAt: previous.createdAt, updatedAt: now };
}

export function searchEntries(entries, { query = '', type = 'all', tag = 'all' } = {}) {
  const terms = String(query).trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
  const selectedTag = String(tag).toLocaleLowerCase();

  return entries
    .filter((entry) => type === 'all' || entry.type === type)
    .filter((entry) => selectedTag === 'all' || entry.tags.includes(selectedTag))
    .filter((entry) => {
      if (!terms.length) return true;
      const searchable = [entry.title, entry.location, entry.url, entry.details, ...entry.tags]
        .join(' ')
        .toLocaleLowerCase();
      return terms.every((term) => searchable.includes(term));
    })
    .sort((a, b) => String(b.updatedAt).localeCompare(String(a.updatedAt)));
}
