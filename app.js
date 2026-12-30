import { createEntry, isItemImage, labelForType, searchEntries, updateEntry, validateEntry } from './domain.js';
import { loadEntries, saveEntries } from './storage.js';
import { prepareItemImage } from './item-image.js';

const state = { entries: loadEntries(), type: 'all', tag: 'all', view: 'home', editingId: null };
const list = document.querySelector('#entry-list');
const template = document.querySelector('#entry-template');
const emptyState = document.querySelector('#empty-state');
const emptyTitle = document.querySelector('#empty-title');
const emptyCopy = document.querySelector('#empty-copy');
const collectionHeading = document.querySelector('#recent-heading');
const searchInput = document.querySelector('#search-input');
const typeSelect = document.querySelector('#entry-type');
const locationField = document.querySelector('#location-field');
const urlField = document.querySelector('#url-field');
const locationInput = document.querySelector('#entry-location');
const urlInput = document.querySelector('#entry-url');
const detailsLabel = document.querySelector('#details-label');
const detailsInput = document.querySelector('#entry-details');
const dialog = document.querySelector('#entry-dialog');
const form = document.querySelector('#entry-form');
const formError = document.querySelector('#form-error');
const clearFilters = document.querySelector('#clear-filters');
const sortSelect = document.querySelector('#sort-select');
const imageInput = document.querySelector('#item-image');
const imagePreview = document.querySelector('#image-preview');
const previewPhoto = document.querySelector('#preview-photo');
const saveButton = document.querySelector('#save-entry');
let itemImage = '';
let imageRequest = 0;
let imagePending = false;
const counts = {
  all: document.querySelector('#all-count'),
  inbox: document.querySelector('#inbox-count'),
};

function showError(message = '') {
  formError.textContent = message;
  formError.hidden = !message;
}

function setItemImage(value = '') {
  itemImage = isItemImage(value) ? value : '';
  imagePreview.hidden = !itemImage;
  if (itemImage) previewPhoto.src = itemImage;
  else previewPhoto.removeAttribute('src');
}

function cancelImageRequest() {
  imageRequest += 1;
  imagePending = false;
  saveButton.disabled = false;
}

imageInput.addEventListener('change', async () => {
  cancelImageRequest();
  const file = imageInput.files[0];
  if (!file) return;
  const request = imageRequest;
  imagePending = true;
  saveButton.disabled = true;
  showError('');
  try {
    const photo = await prepareItemImage(file);
    if (request === imageRequest) setItemImage(photo);
  } catch (error) {
    if (request === imageRequest) {
      imageInput.value = '';
      showError(error.message || 'Could not read this image.');
    }
  } finally {
    if (request === imageRequest) {
      imagePending = false;
      saveButton.disabled = false;
    }
  }
});

document.querySelector('#remove-image').addEventListener('click', () => {
  cancelImageRequest();
  imageInput.value = '';
  setItemImage();
  showError('');
});

function syncTypeFields() {
  const type = typeSelect.value;
  locationField.hidden = type !== 'item';
  urlField.hidden = type !== 'link';
  locationInput.required = type === 'item';
  urlInput.required = type === 'link';
  detailsLabel.textContent = type === 'note' ? 'Note' : 'Notes (optional)';
  detailsInput.placeholder = type === 'note' ? 'Write the note you want to find later.' : 'Add a useful detail for future you.';
}

function formatDate(value) {
  const date = new Date(value);
  if (Number.isNaN(date.valueOf())) return '';
  return new Intl.DateTimeFormat(undefined, { month: 'short', day: 'numeric' }).format(date);
}

function makeTagButton(tag) {
  const button = document.createElement('button');
  button.className = 'tag-button';
  button.type = 'button';
  button.textContent = `#${tag}`;
  button.setAttribute('aria-label', `Filter by tag ${tag}`);
  button.dataset.tagFilter = tag;
  return button;
}

function makeEntryCard(entry) {
  const fragment = template.content.cloneNode(true);
  const card = fragment.querySelector('.entry-card');
  card.dataset.id = entry.id;
  card.dataset.type = entry.type;
  fragment.querySelector('.type-mark').textContent = labelForType(entry.type).slice(0, 1);
  if (entry.type === 'item' && isItemImage(entry.image)) {
    fragment.querySelector('.type-mark').hidden = true;
    const photo = fragment.querySelector('.entry-photo');
    photo.src = entry.image;
    photo.hidden = false;
  }
  fragment.querySelector('.entry-title').textContent = entry.title;
  fragment.querySelector('.entry-type').textContent = labelForType(entry.type);

  const location = fragment.querySelector('.entry-location');
  location.textContent = entry.location || '';
  location.hidden = !entry.location;

  const details = fragment.querySelector('.entry-details');
  details.textContent = entry.details || '';
  details.hidden = !entry.details;

  const link = fragment.querySelector('.entry-link');
  if (entry.url) {
    link.href = entry.url;
    link.textContent = entry.url.replace(/^https?:\/\//, '');
  } else {
    link.hidden = true;
  }

  const tags = fragment.querySelector('.entry-tags');
  for (const tag of entry.tags || []) tags.append(makeTagButton(tag));
  tags.hidden = !entry.tags?.length;
  fragment.querySelector('.entry-updated').textContent = `Updated ${formatDate(entry.updatedAt)}`;
  return fragment;
}

function updateFilterButtons() {
  document.querySelectorAll('[data-type-filter]').forEach((button) => {
    const selected = button.dataset.typeFilter === state.type;
    button.classList.toggle('is-selected', selected && button.classList.contains('filter-chip'));
    button.setAttribute('aria-pressed', String(selected));
  });
  document.querySelectorAll('[data-view]').forEach((button) => {
    const selected = button.dataset.view === state.view;
    button.classList.toggle('is-active', selected);
    button.setAttribute('aria-pressed', String(selected));
  });
}

function render() {
  const query = searchInput.value;
  const results = searchEntries(state.entries, { query, type: state.type, tag: state.tag })
    .filter((entry) => state.view !== 'inbox' || !entry.tags?.length);
  const sorted = [...results];
  if (sortSelect.value === 'oldest') sorted.reverse();
  if (sortSelect.value === 'title') sorted.sort((a, b) => a.title.localeCompare(b.title));

  list.replaceChildren(...sorted.map(makeEntryCard));
  emptyState.hidden = sorted.length > 0;
  collectionHeading.textContent = state.view === 'inbox' ? 'Inbox' : 'Your saved memories';
  if (state.view === 'inbox' && !state.entries.some((entry) => !entry.tags?.length)) {
    emptyTitle.textContent = 'Your inbox is clear.';
    emptyCopy.textContent = 'New entries without tags will show here until you organize them.';
  } else if (!state.entries.length) {
    emptyTitle.textContent = 'Your memory is a blank page.';
    emptyCopy.textContent = 'Start with something you often forget where you put.';
  } else {
    emptyTitle.textContent = 'No memories found.';
    emptyCopy.textContent = 'Try a different search or clear the filters.';
  }

  counts.all.textContent = String(state.entries.length);
  counts.inbox.textContent = String(state.entries.filter((entry) => !entry.tags?.length).length);
  document.querySelector('#collection-summary').textContent = state.view === 'inbox'
    ? `${sorted.length} ${sorted.length === 1 ? 'memory' : 'memories'} waiting for a tag`
    : state.entries.length
      ? `${state.entries.length} ${state.entries.length === 1 ? 'memory' : 'memories'} · kept on this device`
      : 'Your items, links, and notes in one searchable place.';
  clearFilters.hidden = !query && state.type === 'all' && state.tag === 'all' && state.view === 'home';
  updateFilterButtons();
}

function openForm({ type = 'item', entry = null } = {}) {
  state.editingId = entry?.id || null;
  form.reset();
  cancelImageRequest();
  setItemImage(entry?.image);
  showError('');
  typeSelect.value = entry?.type || type;
  document.querySelector('#dialog-title').textContent = entry ? 'Edit memory' : 'Add a memory';
  document.querySelector('#save-entry').textContent = entry ? 'Save changes' : 'Save entry';
  if (entry) {
    document.querySelector('#entry-title').value = entry.title;
    locationInput.value = entry.location || '';
    urlInput.value = entry.url || '';
    detailsInput.value = entry.details || '';
    document.querySelector('#entry-tags').value = (entry.tags || []).join(', ');
  }
  syncTypeFields();
  dialog.showModal();
  document.querySelector('#entry-title').focus();
}

function closeForm() {
  dialog.close();
  state.editingId = null;
  showError('');
}

dialog.addEventListener('close', cancelImageRequest);

function collectFormData() {
  const data = new FormData(form);
  return {
    type: String(data.get('type') || ''),
    title: String(data.get('title') || ''),
    location: String(data.get('location') || ''),
    image: typeSelect.value === 'item' ? itemImage : '',
    url: String(data.get('url') || ''),
    details: String(data.get('details') || ''),
    tags: String(data.get('tags') || ''),
  };
}

function persist(entries) {
  const saved = saveEntries(entries);
  if (!saved) {
    showError('Could not save. Browser storage may be full. Try removing a photo or freeing browser storage.');
  }
  if (saved) state.entries = entries;
  return saved;
}

document.querySelectorAll('[data-open-form]').forEach((button) => {
  button.addEventListener('click', () => openForm({ type: button.dataset.entryType || 'item' }));
});

document.querySelector('#close-dialog').addEventListener('click', closeForm);
document.querySelector('#cancel-dialog').addEventListener('click', closeForm);
typeSelect.addEventListener('change', syncTypeFields);
searchInput.addEventListener('input', render);
sortSelect.addEventListener('change', render);

document.querySelectorAll('[data-type-filter]').forEach((button) => {
  button.addEventListener('click', () => {
    state.type = button.dataset.typeFilter;
    state.tag = 'all';
    state.view = 'home';
    render();
  });
});

document.querySelector('[data-inbox-filter]').addEventListener('click', () => {
  state.view = 'inbox';
  state.type = 'all';
  state.tag = 'all';
  searchInput.value = '';
  render();
});

document.querySelector('[data-view="home"]').addEventListener('click', () => {
  state.view = 'home';
  render();
});

clearFilters.addEventListener('click', () => {
  searchInput.value = '';
  state.type = 'all';
  state.tag = 'all';
  state.view = 'home';
  render();
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (imagePending) return;
  showError('');
  const input = collectFormData();
  const validationError = validateEntry(input);
  if (validationError) {
    showError(validationError);
    return;
  }

  try {
    let nextEntries;
    if (state.editingId) {
      const previous = state.entries.find((entry) => entry.id === state.editingId);
      if (!previous) throw new Error('This entry is no longer available.');
      nextEntries = state.entries.map((entry) => entry.id === previous.id ? updateEntry(previous, input) : entry);
    } else {
      nextEntries = [createEntry(input), ...state.entries];
    }
    if (persist(nextEntries)) {
      closeForm();
      render();
    }
  } catch (error) {
    showError(error.message || 'Could not save this entry.');
  }
});

list.addEventListener('click', (event) => {
  const card = event.target.closest('.entry-card');
  if (!card) return;
  const entry = state.entries.find((item) => item.id === card.dataset.id);
  if (!entry) return;

  const tagButton = event.target.closest('[data-tag-filter]');
  if (tagButton) {
    state.type = 'all';
    state.tag = tagButton.dataset.tagFilter;
    state.view = 'home';
    render();
    return;
  }

  if (event.target.closest('.edit-entry')) {
    openForm({ entry });
    return;
  }

  if (event.target.closest('.delete-entry')) {
    if (!window.confirm(`Delete “${entry.title}”?`)) return;
    const remaining = state.entries.filter((item) => item.id !== entry.id);
    if (persist(remaining)) render();
    else window.alert('Could not save the deletion. Check browser storage and try again.');
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === '/' && !dialog.open && !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) {
    event.preventDefault();
    searchInput.focus();
  }
});

render();
