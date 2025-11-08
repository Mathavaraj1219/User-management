import { useEffect,useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {deleteUser, fetchUsers, updateUser} from './userSlice';

function EditableText({ value, onChange }) {
  const [isEditing, setIsEditing] = useState(false);
  const [text, setText] = useState(value);

  useEffect(() => {
    setText(value);
  }, [value]);

  const handleBlur = () => {
    setIsEditing(false);
    onChange(text); 
  };

  return isEditing ? (
    <input
      type="text"
      value={text}
      autoFocus
      onChange={(e) => setText(e.target.value)}
      onBlur={handleBlur}
    />
  ) : (
    <span
      style={{ cursor: "pointer", padding: "4px", display: "inline-block" }}
      onClick={() => setIsEditing(true)}
    >
      {text}
    </span>
  );
}



export default function Userlist(){
    const dispatch = useDispatch();
    const { items, status,error } = useSelector(state => state.users);
    const [user, setUser] = useState([]);


      useEffect(() => {
        if (status === 'succeeded')
            setUser(items);
        }, [status, items]);


    useEffect(() => {
        if (status === 'idle')
            dispatch(fetchUsers());
        }, [status, dispatch]);

      if (status === 'loading') return <p>Loading...</p>;
      if (status === 'failed') return <p>Error: {error}</p>;
     
      const handleUpdate = (value, field, id) => {
            setUser((privious)=> {
                    return privious.map((use) => {
                     return use._id === id ? {...use,[field]:value} : use
            })
      })
      };

      const updateData = (id)=>{
          const Data = user.find((data)=> data._id === id);
          if(Data){
          dispatch(updateUser({id,data:Data}));
          }
      }

      const deleteData = (id) =>{
         setUser(previous =>{
              return previous.filter(use => use._id !== id)
         })
        dispatch(deleteUser(id));
      }

    return (
      <div className="m-4 p-3 bg-gray-300 shadow-lg rounded-xl">
        <h2 className="text-2xl underline font-bold  my-10 text-center text-blue-600">User List</h2>
      <table className="table-auto">
        <tbody>
          <tr >
          <th className="px-4 p-2 font-bold">S.no</th>
          <th className="px-4 p-2 font-bold">Name</th>
          <th className="px-4 p-2 font-bold">City</th>
        </tr>
         {user.map((users,index) => <tr key={users._id}>
              <td className="px-4 p-2 font-bold">{index+1}</td>
              <td className="px-4 p-2 font-bold"><EditableText onChange={(e)=> handleUpdate(e,"name",users._id)} value={users.name}/></td>
              <td className="px-4 p-2 font-bold"><EditableText onChange={(e)=> handleUpdate(e,"city",users._id)} value={users.city}/></td>
              <td className=""><button className="bg-blue-400 text-white font-bold my-4 py-1 px-4 rounded-full hover:bg-green-600 hover:text-black" onClick={()=> updateData(users._id)}>Update</button></td>
              <td className=""><button className="bg-blue-400 text-white font-bold my-4 py-1 px-4 rounded-full hover:bg-red-600 hover:text-black" onClick={()=> deleteData(users._id)}>Delete</button></td>
              </tr>)}
        </tbody>
      </table>
      </div>
    );

};