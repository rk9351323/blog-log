/**
 * main.js — Application entry point
 *
 * Wires together the data layer (data.js) and the UI layer (ui.js).
 * Handles form submission, deletion, and initial render.
 */

import { addBlog, deleteBlog, createBlog, updateBlog } from './js/data.js';
import {
  renderBlogList,
  animateRemoveCard,
  bindDeleteEvents,
  showToast,
  setFormError,
} from './js/ui.js';

// ─── DOM References ──────────────────────────────────────────
const form      = document.getElementById('blog-form');
const titleInput = document.getElementById('title');
const bodyInput  = document.getElementById('body');
const blogList   = document.getElementById('blog-list');

// ─── Form Submission ─────────────────────────────────────────
form.addEventListener('submit', e => {
  e.preventDefault();
  setFormError(null);

  const title = titleInput.value.trim();
  const body  = bodyInput.value.trim();

  // Validation
  if (!title && !body) {
    setFormError('Please fill in both the title and body.');
    titleInput.focus();
    return;
  }
  if (!title) {
    setFormError('A title is required.');
    titleInput.focus();
    return;
  }
  if (!body) {
    setFormError('The post body cannot be empty.');
    bodyInput.focus();
    return;
  }

  // Create + store
  const newBlog = createBlog(title, body);
  addBlog(newBlog);

  // Re-render and reset
  renderBlogList(blogList);
  form.reset();
  titleInput.focus();

  showToast('✦ Post published!', 'success');
});

// ─── Delete with animated removal ────────────────────────────
bindDeleteEvents(blogList, (id) => {
  const card = blogList.querySelector(`[data-id="${id}"]`);
  if (!card) return;

  animateRemoveCard(card, () => {
    deleteBlog(id);
    // Update count + empty state without full re-render
    renderBlogList(blogList);
  });

  showToast('Post removed.', 'error');
});

// ─── Edit Blog Posts In-Place ─────────────────────────────────
blogList.addEventListener('input', e => {
  const card = e.target.closest('.blog-card');
  if (!card) return;
  
  const id = Number(card.dataset.id);
  if (e.target.classList.contains('card-title')) {
    updateBlog(id, e.target.textContent, undefined);
  } else if (e.target.classList.contains('card-body')) {
    updateBlog(id, undefined, e.target.textContent);
  }
});

// ─── Initial Render ───────────────────────────────────────────
renderBlogList(blogList);