import { useState } from "react";
import { updateUser } from "../../services/userService";
import { Navigate } from "react-router-dom";

function UpdateUser()
{
 const [id,setId]=useState("");
 const [username,setUsername]=useState("");
 const [password,setPassword]=useState("");
 
 if (!localStorage.getItem("token")) {
  return <Navigate to="/"replace/>
 }

 const handleUpdate=
 async()=>
 {
  try
  {
    
   await updateUser(
   id,
   {
    id,
    username,
    password
   });

   toast.success("User Updated Successfully");
   
   setId("");
   setUsername("");
   setPassword("");
  }

  catch(error)
{
 console.log(error);

 toast.error("Failed To Update User");
}
 };

 return(
<div
className="container-fluid min-vh-100 d-flex justify-content-center align-items-center"
style={{
background:
"linear-gradient(135deg,#0f2027,#203a43,#2c5364)"
}}
>

<div
className="card shadow-lg border-0"
style={{
width:"500px",
borderRadius:"20px"
}}
>

<div className="card-body p-5">

<h2
className="text-center fw-bold mb-4"
>
👤 Update User
</h2>

<div className="mb-3">

<label className="form-label">
User ID
</label>

<input
type="number"
className="form-control"
placeholder="Enter User ID"
value={id}
onChange={(e)=>setId(e.target.value)}
/>

</div>

<div className="mb-3">

<label className="form-label">
Username
</label>

<input
type="text"
className="form-control"
placeholder="Enter Username"
value={username}
onChange={(e)=>setUsername(e.target.value)}
/>

</div>

<div className="mb-4">

<label className="form-label">
Password
</label>

<input
type="password"
className="form-control"
placeholder="Enter Password"
value={password}
onChange={(e)=>setPassword(e.target.value)}
/>

</div>

<button
className="btn btn-warning w-100"
onClick={handleUpdate}
>
Update User
</button>

</div>

</div>

</div>
);
}

export default UpdateUser;