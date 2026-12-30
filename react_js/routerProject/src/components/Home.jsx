import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
function Home() {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  function GoToUserPage() {
    
    navigate(`/user/${name}`);
  }
  return (
    <div>
      <h1>Home Page</h1>
      <p>Welcome to the Home Page!</p>
      <input
        type="text"
        placeholder="Enter your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <button onClick={GoToUserPage}>Go to User Page</button>
    </div>
  );
}
export default Home;
   