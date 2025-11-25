import { useState } from 'react';

export default function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    if (typeof window === 'undefined') return initialValue;
    try {
      const item = window.localStorage.getItem(key);
      return item != null ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error('Error reading localStorage', error);
      return initialValue;
    }
  });

  const setValue = (newValue) => {
    setStoredValue((prev) => {
      const valueToStore =
        typeof newValue === 'function' ? newValue(prev) : newValue;

      try {
        if (typeof window !== 'undefined') {
          window.localStorage.setItem(
            key,
            JSON.stringify(valueToStore)
          );
        }
      } catch (error) {
        console.error('Error writing localStorage', error);
      }

      return valueToStore;
    });
  };

  return [storedValue, setValue];
}
