/**
 * ui.js — DOM rendering and UI interaction module
 * Responsible for all HTML updates and event delegation.
 */

import { getBlogs, getBlogCount } from './data.js';

/**
 * Formats a Date object into a readable string like "May 16, 2026 · 10:42 AM"
 * @param {Date} date
 * @returns {string}
 */
function formatDate(date) {
  return date.toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
}

/**
 * Creates a single blog card <li> element.
 * @param {{ id: number, title: string, body: string, createdAt: Date }} blog
 * @returns {HTMLLIElement}
 */
function createBlogCard(blog) {
  const li = document.createElement('li');
  li.className = 'blog-card';
  li.dataset.id = blog.id;

  li.innerHTML = `
    <div class="card-header">
      <h2 class="card-title" contenteditable="true">${escapeHtml(blog.title)}</h2>
      <button
        class="delete-btn"
        data-id="${blog.id}"
        aria-label="Delete post: ${escapeHtml(blog.title)}"
        title="Delete"
      >✕</button>
    </div>
    <p class="card-body" contenteditable="true">${escapeHtml(blog.body)}</p>
    <div class="card-footer">
      <span class="card-date">${formatDate(blog.createdAt)}</span>
    </div>
  `;

  return li;
}

/**
 * Escapes HTML special characters to prevent XSS.
 * @param {string} str
 * @returns {string}
 */
function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

/**
 * Re-renders the full blog list inside the given container.
 * Also updates the post count badge and empty state visibility.
 * @param {HTMLUListElement} container
 */
export function renderBlogList(container) {
  const blogs = getBlogs();
  const emptyState = document.getElementById('empty-state');
  const postCount = document.getElementById('post-count');

  // Update count
  const count = getBlogCount();
  postCount.textContent = `${count} ${count === 1 ? 'entry' : 'entries'}`;

  // Toggle empty state
  if (emptyState) {
    emptyState.style.display = count === 0 ? 'flex' : 'none';
  }

  container.innerHTML = '';

  blogs.forEach((blog, i) => {
    const card = createBlogCard(blog);
    // Stagger entrance animations
    card.style.animationDelay = `${i * 0.05}s`;
    container.appendChild(card);
  });
}

/**
 * Animates a card out then removes it from the DOM.
 * @param {HTMLElement} card
 * @param {Function} afterRemove - callback once animation finishes
 */
export function animateRemoveCard(card, afterRemove) {
  card.classList.add('removing');
  card.addEventListener('animationend', () => {
    card.remove();
    afterRemove();
  }, { once: true });
}

/**
 * Binds a delegated click listener on the blog list for delete buttons.
 * Calls onDelete(id) with the parsed blog id.
 * @param {HTMLUListElement} container
 * @param {(id: number) => void} onDelete
 */
export function bindDeleteEvents(container, onDelete) {
  container.addEventListener('click', e => {
    const btn = e.target.closest('.delete-btn');
    if (!btn) return;
    const id = Number(btn.dataset.id);
    if (!isNaN(id)) onDelete(id);
  });
}

/**
 * Shows a toast notification.
 * @param {string} message
 * @param {'success'|'error'} type
 */
export function showToast(message, type = 'success') {
  const toast = document.getElementById('toast');
  if (!toast) return;

  toast.textContent = message;
  toast.className = `toast ${type} show`;

  clearTimeout(toast._hideTimer);
  toast._hideTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, 2800);
}

/**
 * Displays or hides a form error message.
 * @param {string|null} message - pass null to hide
 */
export function setFormError(message) {
  const el = document.getElementById('form-error');
  if (!el) return;

  if (message) {
    el.textContent = message;
    el.hidden = false;
  } else {
    el.hidden = true;
    el.textContent = '';
  }
}