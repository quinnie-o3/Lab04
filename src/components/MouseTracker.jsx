import { useEffect } from 'react';

export default function MouseTracker() {
  useEffect(() => {
    function handleMouseMove(e) {
      console.log('Mouse:', e.clientX, e.clientY);
    }

    window.addEventListener('mousemove', handleMouseMove);

    // cleanup on unmount
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return <p>Move the mouse and watch the console for coordinates.</p>;
}
