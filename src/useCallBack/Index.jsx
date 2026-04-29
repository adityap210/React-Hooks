import React, { useCallback, useState } from "react";
import Child from "./Child";

const Index = () => {
  const [counter1, setCounter1] = useState(0);
  const [counter2, setCounter2] = useState(0);

  const handleInc2 = useCallback(() => {
    setCounter2(counter2 + 1);
  }, [counter2]);

  return (
    <div>
      <h1>Index Page</h1>
      <h1>Counter at Parent = {counter1}</h1>

      <button onClick={() => setCounter1(counter1 + 10)}>Increase by 10</button>

      <Child childcounter={handleInc2} />
    </div>
  );
};

export default Index;
