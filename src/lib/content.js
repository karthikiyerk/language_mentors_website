/**
 * Content loader helper
 * Loads and provides access to site content from JSON file
 */

import siteContent from '../data/site-content.json';

/**
 * Get all site content
 * @returns {Object} Complete site content object
 */
export function getContent() {
  return siteContent;
}

/**
 * Get specific section content
 * @param {string} section - Section name (e.g., 'hero', 'courses', 'about')
 * @returns {any} Section content
 */
export function getSection(section) {
  return siteContent[section];
}

/**
 * Get site metadata for SEO
 * @returns {Object} Metadata object
 */
export function getMetadata() {
  return siteContent.metadata;
}

/**
 * Get contact information
 * @returns {Object} Contact information
 */
export function getContact() {
  return siteContent.contact;
}

/**
 * Get courses list
 * @returns {Array} Array of course objects
 */
export function getCourses() {
  return siteContent.courses;
}

/**
 * Get single course by ID
 * @param {string} courseId - Course ID
 * @returns {Object|undefined} Course object or undefined
 */
export function getCourse(courseId) {
  return siteContent.courses.find(course => course.id === courseId);
}

/**
 * Get faculty members
 * @returns {Array} Array of faculty objects
 */
export function getFaculty() {
  return siteContent.faculty;
}

/**
 * Get testimonials
 * @returns {Array} Array of testimonial objects
 */
export function getTestimonials() {
  return siteContent.testimonials;
}

/**
 * Get FAQ items
 * @returns {Array} Array of FAQ objects
 */
export function getFAQ() {
  return siteContent.faq;
}

/**
 * Get services list
 * @returns {Array} Array of service objects
 */
export function getServices() {
  return siteContent.services;
}

/**
 * Get stats
 * @returns {Array} Array of stat objects
 */
export function getStats() {
  return siteContent.stats;
}

export default siteContent;
