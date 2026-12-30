import Home from './components/Home';
import About from './components/About';
import Contact from './components/Contact';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import UserPage from './components/UserPage';

function App() {
  return (
    <div>
      <Navbar />
<Routes>
  <Route path="/" element={<Home/>}></Route>
  <Route path="/about" element={<About/>}></Route>
  <Route path="/contact" element={<Contact/>}></Route>
  <Route path="/user/:name" element={<UserPage/>}></Route>
  <Route path="*" element={<h1>404 Not Found</h1>}></Route>
</Routes>
    </div>
  )
}
export default App;