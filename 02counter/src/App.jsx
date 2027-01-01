import { useState } from "react";
import "./App.css";

function App() {
  /*
  Without useState
  let counter = 20;
  
  const addValue = () => {
    counter = counter + 1;
    console.log(counter);
    };
    
    const removeValue = () => {
      counter = counter - 1;
      console.log(counter);
      };
      */

  const [counter, setCounter] = useState(20);

  const addValue = () => {
    setCounter(counter + 1);
    // setCounter(counter + 1);
    // setCounter(counter + 1);
    // setCounter(counter + 1);
    // setCounter(counter + 1);
    // setCounter((prevCounter) => prevCounter + 1);
    // setCounter((prevCounter) => prevCounter + 1);
    // setCounter((prevCounter) => prevCounter + 1);
    // setCounter((prevCounter) => prevCounter + 1);
  };

  const removeValue = () => {
    setCounter(counter - 1);
  };

  return (
    <>
      <h1>Counter Project</h1>
      <h2>Counter Value : {counter}</h2>
      <button onClick={addValue}>Add Value</button>{" "}
      <button onClick={removeValue}>Remove Value</button>
      <p>Footer : {counter}</p>
    </>
  );
}

export default App;
