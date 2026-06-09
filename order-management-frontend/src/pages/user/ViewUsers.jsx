import { useEffect, useState } from "react";

import {
 getUsers,
 deleteUser
}
from "../../services/userService";

import {
 useNavigate,
 Navigate
}
from "react-router-dom";
import { toast } from "react-toastify";

function ViewUsers()
{
 const [users,setUsers] =
 useState([]);

 const[search,setSearch]=
 useState("");

 const navigate =
 useNavigate();

 if(!localStorage.getItem("token"))
 {
  return <Navigate to="/" replace />;
 }

 useEffect(()=>
 {
  loadUsers();
 },[]);

 const loadUsers =
 async() =>
 {
  try
  {
   const response =
   await getUsers();

   setUsers(
    response.data
   );
  }

  catch(error)
  {
   console.log(error);
  }
 };

 const handleDelete =
 async(id) =>
 {
  try
  {
   if(
    window.confirm(
     "Are you sure you want to delete this user?"
    )
   )
   {
    await deleteUser(id);

    toast.success("User Deleted Successfully");

    loadUsers();
   }
  }

  catch(error)
  {
    toast.error("Failed to Delete Product");
  }
 };

 return(
 <div
 className="container-fluid min-vh-100 py-4"
 style={{
  background:
  "linear-gradient(135deg,#0f2027,#203a43,#2c5364)"
 }}
 >

 <div className="container">

 <div className="d-flex justify-content-between align-items-center mb-4">

 <h1
 className="fw-bold text-white"
 >
 👤 User Management
 </h1>

 <button
 className="btn btn-success"
 onClick={()=>
 navigate("/add-user")
 }
 >
 + Add User
 </button>

 </div>

 <div
 className="p-4 shadow-lg"
 style={{
  background:"rgba(255,255,255,0.15)",
  backdropFilter:"blur(12px)",
  borderRadius:"20px"
 }}
 >

 <input
type="text"
className="form-control mb-3"
placeholder="🔍 Search User by Username"
value={search}
onChange={(e)=>
setSearch(e.target.value)
}
/>

 <div className="table-responsive">

 <table
 className="table table-hover table-light align-middle"
 >

 <thead className="table-dark">

 <tr>

 <th>ID</th>

 <th>Username</th>

 <th>Actions</th>

 </tr>

 </thead>

 <tbody>

 
{
 users
 .filter(user =>
 user.username
 .toLowerCase()
 .includes(
 search.toLowerCase()
)
)
.map(
(user)=>(

<tr
key={user.id}
>

  <td>
  {user.id}
  </td>

  <td>
  {user.username}
  </td>

  <td>

  <button
  className="btn btn-warning btn-sm me-2"
  onClick={()=>
  navigate("/update-user")
  }
  >
  Update
  </button>

  <button
  className="btn btn-danger btn-sm"
  onClick={()=>
  handleDelete(user.id)
  }
  >
  Delete
  </button>

  </td>

  </tr>

  ))
 }

 </tbody>

 </table>

 </div>

 </div>

 </div>

 </div>
 );
}

export default ViewUsers;