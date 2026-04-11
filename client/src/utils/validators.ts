// Validation utility functions for StoreHub forms

/**
 * Validate email format
 */
export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Validate password strength
 * Requirements: at least 6 characters
 */
export const validatePassword = (password: string): { valid: boolean; errors: string[] } => {
  const errors: string[] = [];

  if (password.length < 6) {
    errors.push('Password must be at least 6 characters long');
  }

  return {
    valid: errors.length === 0,
    errors,
  };
};

/**
 * Validate product title
 */
export const validateProductTitle = (title: string): { valid: boolean; errors: string[] } => {
  const errors: string[] = [];

  if (!title || title.trim().length === 0) {
    errors.push('Product title is required');
  }

  if (title.length < 5) {
    errors.push('Product title must be at least 5 characters long');
  }

  if (title.length > 200) {
    errors.push('Product title must not exceed 200 characters');
  }

  return {
    valid: errors.length === 0,
    errors,
  };
};

/**
 * Validate product price
 */
export const validatePrice = (price: number): { valid: boolean; errors: string[] } => {
  const errors: string[] = [];

  if (price <= 0) {
    errors.push('Price must be greater than 0');
  }

  if (!Number.isInteger(price)) {
    errors.push('Price must be a whole number');
  }

  return {
    valid: errors.length === 0,
    errors,
  };
};

/**
 * Validate product quantity
 */
export const validateQuantity = (quantity: number): { valid: boolean; errors: string[] } => {
  const errors: string[] = [];

  if (quantity <= 0) {
    errors.push('Quantity must be greater than 0');
  }

  if (!Number.isInteger(quantity)) {
    errors.push('Quantity must be a whole number');
  }

  return {
    valid: errors.length === 0,
    errors,
  };
};

/**
 * Validate URL format
 */
export const validateUrl = (url: string): boolean => {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
};

/**
 * Validate image URL
 */
export const validateImageUrl = (url: string): boolean => {
  if (!validateUrl(url)) return false;
  const imageExtensions = ['.jpg', '.jpeg', '.png', '.gif', '.webp'];
  return imageExtensions.some((ext) => url.toLowerCase().endsWith(ext));
};

/**
 * Validate review rating
 */
export const validateRating = (rating: number): { valid: boolean; errors: string[] } => {
  const errors: string[] = [];

  if (rating < 1 || rating > 5) {
    errors.push('Rating must be between 1 and 5');
  }

  if (!Number.isInteger(rating)) {
    errors.push('Rating must be a whole number');
  }

  return {
    valid: errors.length === 0,
    errors,
  };
};

/**
 * Validate review comment
 */
export const validateReviewComment = (comment: string): { valid: boolean; errors: string[] } => {
  const errors: string[] = [];

  if (!comment || comment.trim().length === 0) {
    errors.push('Review comment is required');
  }

  if (comment.length < 10) {
    errors.push('Review comment must be at least 10 characters long');
  }

  if (comment.length > 1000) {
    errors.push('Review comment must not exceed 1000 characters');
  }

  return {
    valid: errors.length === 0,
    errors,
  };
};
