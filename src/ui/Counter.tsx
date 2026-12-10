import { useEffect, useState } from "react";

// presentation layer / ui
export const Counter = () => {
  const { count, inc } = useCounter();

  return (
    <button style={{ fontSize: "100px" }} onClick={() => inc(1)}>
      {count}
    </button>
  );
};

export const CounterForChildren = () => {
  const { count, inc } = useCounter(3);

  return (
    <button style={{ fontSize: "100px" }} onClick={() => inc(3)}>
      {count}
    </button>
  );
};


// bll/state management/custom hook
const useCounter = (startValue: number = 0) => {
  // businerr rules / business invariants
  const [count, setCount] = useState(startValue);

  useEffect(() => {
    setInterval(() => {
      setCount(startValue)
    }, 3000)
  }, [])

  return { 
    count,
    inc: (incValue: number = 1) => {
      setCount(count + incValue)
    }
  };
};


