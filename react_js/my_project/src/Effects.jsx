import React, { useEffect, useState } from 'react';
function Effects() {
    const [count, setCount] = useState(0);
    useEffect(() => {
        document.title = `Count: ${count}`;
    });
    const increase = () => {
        setCount(c=> c + 1);
    }   
    const decrease = () => {
        setCount(c=> c - 1);
    }
    return (
        <>
            <h1>Count: {count}</h1>
            <button onClick={increase}>Add</button>
            <button onClick={decrease}>Decrease</button>
            
        </>
    )
}
export default Effects;