import React,{useState} from "react";
function Change()
{
    const [name,setName]=useState("Guest");
    const [comment,setComment]=useState("");
    const handleChangeName=(e)=>{
        setName(e.target.value);
    }
    const handleChangeComments=(e)=>{
        setComment(e.target.value);
    }
    return(
        <>
        <input value={name} onChange={handleChangeName}/>
        <p>Hello {name}</p><br/> <br/>
        <textarea value={comment} onChange={handleChangeComments}
                     placeholder="Enter comments..."/><br/><br/>
        <p>comments: {comment}</p>
        </>
    )
}
export default Change;