import React, { useEffect } from "react";

const Child = ({ childcounter }) => {
     
  useEffect(() => {
    console.log("Hello from Child")
  }, [childcounter]);

  return (
    <div>
      <h1>This is child component</h1>
    \
    </div>

    
  );
};

export default Child;