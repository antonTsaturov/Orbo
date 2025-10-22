import { useEffect, useRef } from 'react';

const useRepeatFunction = (fn, times, delay) => {
    const countRef = useRef(0);

    useEffect(() => {
      if (countRef.current < times) {
        const timeoutId = setTimeout(() => {
          fn();
          countRef.current++;
        }, delay);
        
        return () => clearTimeout(timeoutId);
      }
    }, [fn, times, delay, countRef.current]); // Re-run when count changes //countRef.current
}
export default useRepeatFunction;