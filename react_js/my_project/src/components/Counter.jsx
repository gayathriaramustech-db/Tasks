import React, { useState } from 'react';
function Counter() {
    const [count,setCount]=useState(0);
    const increaseCount=()=>{
        setCount(count+1);
    }
    const decreaseCount=()=>{       
        setCount(count-1);
    }
    const resetCount=()=>{
        setCount(0);
    }
    return(
        <div>
            <p>Count: {count}</p>
            <button onClick={increaseCount}>Increase</button>&nbsp;&nbsp;
            <button onClick={decreaseCount}>Decrease</button>&nbsp;&nbsp;
            <button onClick={resetCount}>Reset</button>
        </div>
    )

}
export default Counter;