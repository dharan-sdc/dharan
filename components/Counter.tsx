'use client';

import { useEffect, useState } from 'react';

export default function Counter({ from = 0, to = 100, duration = 1500 }) {
  const [count, setCount] = useState(from);

  useEffect(() => {
    let start = from;
    const increment = (to - from) / (duration / 16);

    const counter = setInterval(() => {
      start += increment;
      if (start >= to) {
        start = to;
        clearInterval(counter);
      }
      setCount(Math.floor(start));
    }, 16);

    return () => clearInterval(counter);
  }, [from, to, duration]);

  return <span>{count}</span>;
}
