import React, {useState} from "react";
function Change()
{   
    const handleAddFruit=()=>{
        const newFruit=document.getElementById("addFruit").value;   
        setFruits(f=>[...f,newFruit]);
    }
   
    const [fruits,setFruits]=useState(["Apple","Banana","Cherry","Dates","Elderberry"]);
    return(
        <div>
            <h3>My fruits: </h3>
            <ul>
                {fruits.map((fruit,index)=>(
                    <li key={index}>{fruit}</li>
                ))}
            </ul>
            <input type="text" id="addFruit" placeholder="Add a fruit" />
            <button onClick={handleAddFruit}>Add Fruit</button>
        </div>
    )
}
export default Change;