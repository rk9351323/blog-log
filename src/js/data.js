/**
 * data.js — Blog data store (persisted in localStorage)
 * Manages the blog post collection: add, get, delete, update.
 */

const STORAGE_KEY = 'blog_manager_posts';

/** @type {Array<{id: number, title: string, body: string, createdAt: Date}>} */
let blogs = [];

const storedData = localStorage.getItem(STORAGE_KEY);
if (storedData) {
  try {
    blogs = JSON.parse(storedData).map(blog => ({
      ...blog,
      createdAt: new Date(blog.createdAt) // Hydrate Date object
    }));
  } catch (e) {
    console.error("Failed to parse blogs from local storage", e);
  }
}

function saveToStorage() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(blogs));
}

/**
 * Returns a shallow copy of the current blog list.
 * @returns {Array}
 */
export function getBlogs() {
  return [...blogs];
}

/**
 * Returns the total number of blog posts.
 * @returns {number}
 */
export function getBlogCount() {
  return blogs.length;
}

/**
 * Adds a new blog post to the store.
 * @param {{ id: number, title: string, body: string, createdAt: Date }} blog
 */
export function addBlog(blog) {
  blogs.unshift(blog); // newest first
  saveToStorage();
}

/**
 * Removes a blog post by its id.
 * @param {number} id
 * @returns {boolean} true if a post was removed
 */
export function deleteBlog(id) {
  const before = blogs.length;
  blogs = blogs.filter(blog => blog.id !== id);
  if (blogs.length < before) {
    saveToStorage();
    return true;
  }
  return false;
}

/**
 * Updates an existing blog post.
 * @param {number} id 
 * @param {string} [title] 
 * @param {string} [body] 
 */
export function updateBlog(id, title, body) {
  const blog = blogs.find(b => b.id === id);
  if (blog) {
    if (title !== undefined) blog.title = title.trim();
    if (body !== undefined) blog.body = body.trim();
    saveToStorage();
  }
}

/**
 * Creates a new blog post object (does not store it).
 * @param {string} title
 * @param {string} body
 * @returns {{ id: number, title: string, body: string, createdAt: Date }}
 */
export function createBlog(title, body) {
  return {
    id: Date.now(),
    title: title.trim(),
    body: body.trim(),
    createdAt: new Date(),
  };
}