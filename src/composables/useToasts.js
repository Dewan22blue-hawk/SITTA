import { ref, readonly } from 'vue';

const toasts = ref([]);
let toastId = 0;

/**
 * A composable for managing toast notifications.
 */
export function useToasts() {
  
  /**
   * Adds a new toast notification.
   * @param {Object} options - The toast options.
   * @param {string} options.message - The message to display.
   * @param {string} [options.type='info'] - The type of toast (info, success, warning, danger).
   * @param {number} [options.duration=5000] - Duration in ms to show the toast.
   */
  const addToast = ({ message, type = 'info', duration = 5000 }) => {
    const id = toastId++;
    toasts.value.push({ id, message, type });

    setTimeout(() => {
      removeToast(id);
    }, duration);
  };

  /**
   * Removes a toast notification by its ID.
   * @param {number} id - The ID of the toast to remove.
   */
  const removeToast = (id) => {
    const index = toasts.value.findIndex(toast => toast.id === id);
    if (index > -1) {
      toasts.value.splice(index, 1);
    }
  };

  return {
    toasts: readonly(toasts),
    addToast,
    removeToast,
  };
}