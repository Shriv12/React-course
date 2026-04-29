import { useState } from "react";

function Counter() {

  const [count, setCount] = useState(10)

  const addValue = () => {
    setCount(count + 1);
    
    // This add the value only once, since one method updating one value, so bundles up and executes only once
    // setCount(count + 1);
    // setCount(count + 1);
    // setCount(count + 1);
    // setCount(count + 1);


    // This add the value in +4, since the callback depends on the previous value
    // setCount((prevValue) => prevValue + 1)
    // setCount((prevValue) => prevValue + 1)
    // setCount((prevValue) => prevValue + 1)
    // setCount((prevValue) => prevValue + 1)
  };
  const removeValue = () => {
    setCount(count - 1)
  }

  return (
    <>
      <h1>React course</h1>
      <h2>counter value: {count}</h2>
      <button onClick={addValue}>Add Value</button>
      <button onClick={removeValue}>Remove Value</button>
    </>
  ); 
}

export default Counter;
