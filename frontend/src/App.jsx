import AddUsers from './users/addUser';
import UserList from './users/userList'

function App() {
  return (
    <div className="max-w-3xl mx-auto mt-12 p-6 bg-gray-200 shadow-lg rounded-xl">
      <h1 className="text-2xl font-bold  mb-10 text-center text-blue-600">User App</h1>
      <AddUsers />
      <UserList />
    </div>
  );
}

export default App;
