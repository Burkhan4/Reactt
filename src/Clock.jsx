import { useState, useEffect } from 'react';

function Clock() {
  const [t, setT] = useState("");

  useEffect(() => {
    setInterval(() => {
      const d = new Date();
      setT(d.getHours() + ":" + d.getMinutes() + ":" + d.getSeconds());
    }, 1000);
  }, []);

  return <div className='m-auto text-2xl max-w-25 mb-10'>{t}</div>;
}

export default Clock;