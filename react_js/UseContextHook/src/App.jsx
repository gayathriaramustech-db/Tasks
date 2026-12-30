import ComponentRef from "./ComponentRef";
import ComponentA from "./ComponentA";
import ComponentUseMemo from "./ComponentUseMemo";
function App() {
  return (
    <div>
      <ComponentA/>
      <ComponentRef/>
      <ComponentUseMemo/>
    </div>
  );
}
export default App;