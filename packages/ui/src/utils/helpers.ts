// Utility functions for the UI library

/**
 * Format a date to a readable string
 */
export const formatDate = (date: Date): string => {
  return date.toLocaleDateString();
};

/**
 * Debounce function to limit function calls
 */
export const debounce = <T extends (...args: unknown[]) => unknown>(
  func: T,
  wait: number
): ((...args: Parameters<T>) => void) => {
  let timeout: ReturnType<typeof setTimeout> | null = null;

  return function executedFunction(...args: Parameters<T>) {
    const later = () => {
      timeout = null;
      func(...args);
    };

    if (timeout) clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};

/**
 * Truncate a string to a specified length and append an ellipsis.
 * @param text - The string to truncate.
 * @param maxLength - Maximum allowed length (default 100).
 * @returns The truncated string, or the original if shorter than maxLength.
 */
export const truncateText = (text: string, maxLength = 100): string => {
  if (maxLength < 0) {
    throw new Error("maxLength must be non-negative");
  }
  if (text.length <= maxLength) {
    return text;
  }
  return `${text.slice(0, maxLength)}…`;
};

/**
 * Capitalize the first letter of each word in a string.
 * @param text - The input string.
 * @returns The title-cased string.
 */
export const toTitleCase = (text: string): string => {
  if (!text) return text;
  return text.replace(/\b\w/g, (char) => char.toUpperCase());
};
