import React,{useState,useEffect,useRef} from 'react';
function ComponentRef() {
    const inputRef=useRef(null);
    useEffect(() => {
        console.log("Renders");
    })
    function handleClick(){
        inputRef.current.focus();
        inputRef.current.style.backgroundColor="yellow";
    }
    return(
        <div>
            <button onClick={handleClick}>Click Me</button>
            <input ref={inputRef}/>
            </div>
    )
}
export default ComponentRef;