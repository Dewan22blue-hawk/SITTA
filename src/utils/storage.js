const APP_PREFIX = 'sitta_';
const APP_VERSION = 'v2';

// Define versioned keys
export const KEYS = {
  STOK: `${APP_PREFIX}stok_${APP_VERSION}`,
  DO: `${APP_PREFIX}do_${APP_VERSION}`,
  THEME: `${APP_PREFIX}theme`,
};

/**
 * Loads an item from localStorage.
 * @param {string} key The key to load.
 * @param {*} fallback The fallback value if the key doesn't exist.
 * @returns {*} The parsed value from localStorage or the fallback.
 */
export function load(key, fallback = null) {
  try {
    const item = window.localStorage.getItem(key);
    return item ? JSON.parse(item) : fallback;
  } catch (error) {
    console.error(`Error loading "${key}" from localStorage`, error);
    return fallback;
  }
}

/**
 * Saves an item to localStorage.
 * @param {string} key The key to save.
 * @param {*} value The value to save.
 */
export function save(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error(`Error saving "${key}" to localStorage`, error);
  }
}

/**
 * Placeholder for migrating data from older versions of the app.
 * This function should be called when the app initializes.
 */
export function migrateStorage() {
  // --- Data Migration ---
  const oldStokV1Key = 'sitta_stok_v1'; // Previous versioned key
  const oldStokListKey = 'sitta-stokList'; // Old unversioned key
  const oldDOV1Key = 'sitta_do_v1'; // Previous versioned key
  const oldDOListKey = 'sitta-doList'; // Old unversioned key

  // Migrate sitta_stok_v1 to sitta_stok_v2
  if (localStorage.getItem(oldStokV1Key) && !localStorage.getItem(KEYS.STOK)) {
    const parsedStok = JSON.parse(localStorage.getItem(oldStokV1Key));
    console.log('Migrating stok data from v1 to v2...');
    save(KEYS.STOK, parsedStok);
    localStorage.removeItem(oldStokV1Key);
  }
  // Migrate sitta-stokList (unversioned) to sitta_stok_v2
  else if (localStorage.getItem(oldStokListKey) && !localStorage.getItem(KEYS.STOK)) {
    const parsedStok = JSON.parse(localStorage.getItem(oldStokListKey));
    console.log('Migrating old sitta-stokList to v2...');
    save(KEYS.STOK, parsedStok);
    localStorage.removeItem(oldStokListKey);
  }

  // Migrate sitta_do_v1 to sitta_do_v2
  if (localStorage.getItem(oldDOV1Key) && !localStorage.getItem(KEYS.DO)) {
    const parsedDO = JSON.parse(localStorage.getItem(oldDOV1Key));
    console.log('Migrating DO data from v1 to v2...');
    save(KEYS.DO, parsedDO);
    localStorage.removeItem(oldDOV1Key);
  }
  // Migrate sitta-doList (unversioned) to sitta_do_v2
  else if (localStorage.getItem(oldDOListKey) && !localStorage.getItem(KEYS.DO)) {
    const parsedDO = JSON.parse(localStorage.getItem(oldDOListKey));
    console.log('Migrating old sitta-doList to v2...');
    save(KEYS.DO, parsedDO);
    localStorage.removeItem(oldDOListKey);
  }

  // --- Theme Migration ---
  const oldThemeKey = 'sitta-dark-mode';
  if (localStorage.getItem(oldThemeKey) && !localStorage.getItem(KEYS.THEME)) {
    const isDark = JSON.parse(localStorage.getItem(oldThemeKey));
    console.log('Migrating old sitta-dark-mode to new theme key...');
    save(KEYS.THEME, isDark ? 'dark' : 'light');
    localStorage.removeItem(oldThemeKey);
  }
}

/**
 * Exports all application data to a JSON file.
 */
export function exportAllData() {
  const data = {
    stok: load(KEYS.STOK, []),
    dos: load(KEYS.DO, {}),
    exportedAt: new Date().toISOString(),
  };
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `sitta_backup_${new Date().toISOString().split('T')[0]}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

/**
 * Imports data from a JSON file, replacing existing data.
 * @param {File} file The JSON file to import.
 * @returns {Promise<void>} 
 */
export function importAllData(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const data = JSON.parse(event.target.result);
        if (data.stok && data.dos) {
          save(KEYS.STOK, data.stok);
          save(KEYS.DO, data.dos);
          resolve();
        } else {
          reject(new Error('Invalid backup file format.'));
        }
      } catch (error) {
        reject(new Error('Failed to parse backup file.'));
      }
    };
    reader.onerror = (error) => reject(error);
    reader.readAsText(file);
  });
}
