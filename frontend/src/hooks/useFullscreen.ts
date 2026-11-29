import { useCallback, useEffect, useState } from 'react';

export function useFullscreen() {
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const onChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', onChange);
    return () => document.removeEventListener('fullscreenchange', onChange);
  }, []);

  const enter = useCallback(async (element?: HTMLElement) => {
    try {
      const el = element ?? document.documentElement;
      if (el.requestFullscreen) {
        await el.requestFullscreen();
      }
      setIsFullscreen(true);
    } catch (err) {
      console.error('Fullscreen error:', err);
      setIsFullscreen(true);
    }
  }, []);

  const exit = useCallback(async () => {
    try {
      if (document.fullscreenElement && document.exitFullscreen) {
        await document.exitFullscreen();
      }
    } catch (err) {
      console.error('Exit fullscreen error:', err);
    }
    setIsFullscreen(false);
  }, []);

  const toggle = useCallback(
    async (element?: HTMLElement) => {
      if (isFullscreen) await exit();
      else await enter(element);
    },
    [isFullscreen, enter, exit]
  );

  return { isFullscreen, enter, exit, toggle };
}