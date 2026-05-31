export function loadState(key, defaultValue) {
  try {
    const raw = localStorage.getItem(`academy-${key}`);
    return raw ? JSON.parse(raw) : defaultValue;
  } catch (error) {
    return defaultValue;
  }
}

export function saveState(key, value) {
  try {
    localStorage.setItem(`academy-${key}`, JSON.stringify(value));
  } catch (error) {
    console.warn('Unable to save state', error);
  }
}
