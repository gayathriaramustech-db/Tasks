import { useParams } from 'react-router-dom';
function UserPage() {
  const { name } = useParams();
  return (
    <div>
      <h2> Hello, {name} welcome to user page</h2>
    </div>
  );
}
export default UserPage;