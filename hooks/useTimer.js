import { useState, useRef } from 'react';
let count = 0;


import { timeHandler } from '../functions/timeStorage'

const useTimer = () => {
  const timerRef = useRef(null)
  const [time, setTime] = useState(0);

  const getTime = (mode: string) => {
    if (mode == 'start' && count == 0) {
      timerRef.current = setInterval(() => {
        setTime(prev => prev + 1);
      }, 1000);
      count++;
    }
    if (mode == 'stop') {
      clearInterval(timerRef.current);
      timerRef.current = null;
      timeHandler('save', time);
    }
    if (mode == 'reset' && count == 1) {
      timerRef.current && clearInterval(timerRef.current);
      setTime(0);
      count = 0;
      timeHandler('reset')
    }
  }
  return [time, getTime];
}

export default useTimer;