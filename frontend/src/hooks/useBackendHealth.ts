import { useEffect, useState } from 'react';
import { fetchHealthStatus } from '../services/api';

export type BackendConnectionState = 'checking' | 'online' | 'offline';

export function useBackendHealth(): BackendConnectionState {
  const [status, setStatus] = useState<BackendConnectionState>('checking');

  useEffect(() => {
    const controller = new AbortController();

    fetchHealthStatus(controller.signal)
      .then((data) => {
        setStatus(data.status === 'ok' ? 'online' : 'offline');
      })
      .catch((error: unknown) => {
        if (error instanceof DOMException && error.name === 'AbortError') {
          return;
        }
        setStatus('offline');
      });

    return () => controller.abort();
  }, []);

  return status;
}
