import { useEffect, useState } from 'react';

const AURORA_KEY = 'taskflow-aurora-v1';

export function useAurora() {
  const [enabled, setEnabled] = useState<boolean>(() => {
    try {
      return localStorage.getItem(AURORA_KEY) === 'true';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(AURORA_KEY, String(enabled));
    } catch {
      // Ignorar si localStorage no está disponible
    }
  }, [enabled]);

  return {
    auroraEnabled: enabled,
    toggleAurora: () => setEnabled((prev) => !prev),
  };
}
