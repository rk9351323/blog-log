/**
 * data.js — Blog data store (module-scoped, in-memory)
 * Manages the blog post collection: add, get, delete.
 */

/** @type {Array<{id: number, title: string, body: string, createdAt: Date}>} */
let blogs = [];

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
}

/**
 * Removes a blog post by its id.
 * @param {number} id
 * @returns {boolean} true if a post was removed
 */
export function deleteBlog(id) {
  const before = blogs.length;
  blogs = blogs.filter(blog => blog.id !== id);
  return blogs.length < before;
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