/**
 * Google Reviews API Integration
 * 
 * This module handles fetching reviews from Google Places API.
 * It includes fallback to mock data when API is disabled or unavailable.
 * 
 * To enable Google Reviews:
 * 1. Get Google Places API key from Google Cloud Console
 * 2. Get your Place ID using Place ID Finder
 * 3. Add to .env.local:
 *    NEXT_PUBLIC_GOOGLE_PLACES_API_KEY=your_api_key
 *    NEXT_PUBLIC_GOOGLE_PLACE_ID=your_place_id
 *    NEXT_PUBLIC_GOOGLE_REVIEWS_ENABLED=true
 */

// Mock reviews data (used when API is disabled)
const mockReviews = [
  {
    author_name: "Rajesh Kumar",
    rating: 5,
    text: "Excellent coaching center! The trainers are very knowledgeable and supportive. I achieved my target IELTS score thanks to their guidance.",
    time: Date.now() / 1000,
    profile_photo_url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop"
  },
  {
    author_name: "Priya Sharma",
    rating: 5,
    text: "Best institute for PTE preparation. The study materials and mock tests are excellent. Got 79+ score on first attempt!",
    time: Date.now() / 1000 - 86400,
    profile_photo_url: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop"
  },
  {
    author_name: "Amit Patel",
    rating: 5,
    text: "Highly professional team. The German language course was structured perfectly. Native trainers made learning enjoyable.",
    time: Date.now() / 1000 - 172800,
    profile_photo_url: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop"
  },
  {
    author_name: "Sneha Reddy",
    rating: 5,
    text: "The Language Mentors helped me achieve Band 8 in IELTS. The personalized attention and expert guidance made all the difference.",
    time: Date.now() / 1000 - 259200,
    profile_photo_url: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop"
  },
  {
    author_name: "Vikram Singh",
    rating: 5,
    text: "Great experience learning French here. The trainers are patient and the course structure is comprehensive. Cleared TEF with good scores.",
    time: Date.now() / 1000 - 345600,
    profile_photo_url: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop"
  }
];

/**
 * Check if Google Reviews is enabled
 * @returns {boolean} True if enabled
 */
export function isGoogleReviewsEnabled() {
  return process.env.NEXT_PUBLIC_GOOGLE_REVIEWS_ENABLED === 'true';
}

/**
 * Fetch reviews from Google Places API
 * @returns {Promise<Array>} Array of review objects
 */
export async function fetchGoogleReviews() {
  // If disabled or missing credentials, return mock data
  if (!isGoogleReviewsEnabled()) {
    console.log('Google Reviews is disabled. Using mock data.');
    return mockReviews;
  }

  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_PLACES_API_KEY;
  const placeId = process.env.NEXT_PUBLIC_GOOGLE_PLACE_ID;

  if (!apiKey || !placeId) {
    console.warn('Google Places API credentials missing. Using mock data.');
    return mockReviews;
  }

  try {
    const url = `https://maps.googleapis.com/maps/api/place/details/json?place_id=${placeId}&fields=reviews,rating,user_ratings_total&key=${apiKey}`;
    
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(`Google Places API error: ${response.status}`);
    }

    const data = await response.json();

    if (data.status !== 'OK') {
      throw new Error(`Google Places API status: ${data.status}`);
    }

    // Return reviews or fallback to mock data
    return data.result?.reviews || mockReviews;
  } catch (error) {
    console.error('Error fetching Google reviews:', error);
    console.log('Falling back to mock data.');
    return mockReviews;
  }
}

/**
 * Get mock reviews (for testing)
 * @returns {Array} Mock reviews array
 */
export function getMockReviews() {
  return mockReviews;
}

/**
 * Format review date
 * @param {number} timestamp - Unix timestamp
 * @returns {string} Formatted date string
 */
export function formatReviewDate(timestamp) {
  const date = new Date(timestamp * 1000);
  const now = new Date();
  const diffTime = Math.abs(now - date);
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays === 0) return 'Today';
  if (diffDays === 1) return 'Yesterday';
  if (diffDays < 7) return `${diffDays} days ago`;
  if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
  if (diffDays < 365) return `${Math.floor(diffDays / 30)} months ago`;
  return `${Math.floor(diffDays / 365)} years ago`;
}
