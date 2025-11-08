import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addUser } from './userSlice';

export default function AddUsers() {
    const [use, setUse] = useState({
        name:"",
        city:""
    });
    const dispatch = useDispatch();

    const add = (value,field) => {
         setUse((pre) => (
            {...pre,[field]:value}
         ))
    }

    const submit = ()=>{
        dispatch(addUser(use));
    }

return (
        <form className="grid grid-flow-row m-6">
            <label className="text-black-700 font-bold">Name</label>
            <input className="my-3 px-3 py-2 font-bold border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400" onChange={(e)=> add(e.target.value,"name")} /><br/>
            <label className="text-white-700 font-bold">City</label>
            <input className=" my-3 px-3 py-2 font-bold border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400" onChange={(e)=> add(e.target.value,"city")} /><br/>
            <button className="px-4 py-2 bg-blue-500 font-bold text-white rounded-lg hover:bg-blue-700 hover:text-black transition" onClick={()=> submit()}>Add User</button>
        </form>
    );
};