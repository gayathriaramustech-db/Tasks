import Student from "./Student.jsx";
import List from "./components/List.jsx";
import Button from "./components/Button.jsx"; 
import Counter from "./components/Counter.jsx";
import Change from "./components/Change.jsx";
import UpdaterObjects from "./components/UpdaterObjects.jsx";
import UpdaterFunctionWithArrays from "./components/UpdaterFunctionWithArrays.jsx";
import Effects from "./Effects.jsx";
function App() {
   const fruits = [
        {id: 1, name: 'Apple', calories: 96},
        {id: 2, name: 'Banana', calories: 105},
        {id: 3, name: 'Cherry', calories: 50},
        {id: 4, name: 'Date', calories: 277},
        {id: 5, name: 'Elderberry', calories: 100}
    ];
    const vegetables = [
        {id: 1, name: 'Carrot', calories: 41},
        {id: 2, name: 'Broccoli', calories: 55},
        {id: 3, name: 'Spinach', calories: 23},
        {id: 4, name: 'Cauliflower', calories: 25},
        {id: 5, name: 'Kale', calories: 49}
    ];
  return(
   <>
     <Effects/>
   </>
  )
}

export default App
