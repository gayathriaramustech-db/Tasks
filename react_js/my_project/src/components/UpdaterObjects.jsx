import React,{useState} from "react";
function Change()
{
    const [car,setCar]=useState({brand:"Ford", model:"Mustang",year:1964,color:"red"});
    const handleChangeBrand=(e)=>{
        setCar(c=>({...c,brand:e.target.value}));
    }
    const handleChangeModel=(e)=>{
        setCar(c=>({...c,model:e.target.value}));
    }   
    const handleChangeYear=(e)=>{
        setCar(c=>({...c,year:e.target.value}));
    }   
    const handleChangeColor=(e)=>{
        setCar(c=>({...c,color:e.target.value}));
    }
    return(
        <div>
            <h3>my car : {car.brand} {car.model} {car.year} {car.color}</h3>
            <input value={car.brand} onChange={handleChangeBrand} type="text"/>
            <input value={car.model} onChange={handleChangeModel} type="text"/>
            <input value={car.year} onChange={handleChangeYear} type="number"/>
            <input value={car.color} onChange={handleChangeColor} type="text"/>
        </div>
    )
}
export default Change;