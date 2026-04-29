import React, { useMemo, useState } from "react";

const Index2 = () => {
  const [num, setNum] = useState(10);
  const [count, setCount] = useState(1);

  const calci = useMemo(() => {
    for (let i = 0; i < 1000; i++) {
      console.log("Hello");
    }

    return num * 2;
  }, [num]);

  const result = calci;

  return (
    <div>
      <h1>Num : {result}</h1>
      <button onClick={() => setCount(count + 1)}>Incrememt</button>
      <h1>Count = {count}</h1>

      <h2>Num = {num}</h2>
      <button onClick={()=> setNum(num+1)} >IncNum</button>
    </div>
  );
};

export default Index2;
