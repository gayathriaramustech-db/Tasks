import React, { useState,useMemo } from "react";
function ComponentUseMemo()
{
    const [count, setCount] = useState(0);
   const [number,setNumber]=useState(0);
   const result=useMemo(()=>{
    console.log("Calculating result...");
    for(let i=0;i<1000000000;i++)
        return number*2;
   });

    return (
        <div>
            <h4>Count: {count}</h4>
            <button onClick={() => setCount(count + 1)}>Increment Count</button>
            <h4>Result: {result}</h4>
            <button onClick={() => setNumber(number + 1)}>Change Number</button>
        </div>
    );
}
export default ComponentUseMemo;