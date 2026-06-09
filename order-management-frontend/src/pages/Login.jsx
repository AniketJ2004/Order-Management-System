import { useState } from "react";
import { login } from "../services/authService";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { FaEye, FaEyeSlash } from "react-icons/fa";

function Login()
{
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    const navigate = useNavigate();

    const handleLogin = async() =>
    {
        try
        {
            const response = await login(username, password);

            localStorage.setItem("token", response.data);
            localStorage.setItem("username", username);

            toast.success("Login Successful");

            navigate("/dashboard");
        }
        catch(error)
        {
            toast.error("Invalid Username or Password");
        }
    };

    return(
<div
className="container-fluid min-vh-100"
style={{
background:
"linear-gradient(135deg,#0f172a,#1e293b,#334155)"
}}
>

<div className="row min-vh-100">

{/* Left Section */}

<div
className="col-lg-6 d-flex flex-column justify-content-center align-items-center text-white"
>

<h1
className="display-3 fw-bold"
>
OMS
</h1>

<h3 className="mt-3">
Order Management System
</h3>

<p
className="text-center mt-3 px-5"
>
Manage Users, Products and Orders
using Spring Boot Microservices,
React, JWT Authentication,
API Gateway and Eureka Server.
</p>

</div>

{/* Right Section */}

<div
className="col-lg-6 d-flex justify-content-center align-items-center"
>

<div
className="card shadow-lg border-0"
style={{
width:"450px",
borderRadius:"25px"
}}
>

<div className="card-body p-5">

<h2
className="text-center fw-bold mb-2"
>
Welcome Back
</h2>

<p
className="text-center text-muted mb-4"
>
Sign in to continue
</p>

<div className="mb-3">

<label className="form-label">
Username
</label>

<input
type="text"
className="form-control form-control-lg"
placeholder="Enter Username"
value={username}
onChange={(e)=>
setUsername(e.target.value)
}
/>

</div>

<div className="mb-4">

<label className="form-label">
Password
</label>

<div className="position-relative d-flex align-items-center">

<input
type={showPassword ? "text" : "password"}
className="form-control form-control-lg"
placeholder="Enter Password"
value={password}
onChange={(e)=>
setPassword(e.target.value)
}
/>

<span
onClick={()=>
setShowPassword(!showPassword)
}
style={{
position:"absolute",
right:"15px",
cursor:"pointer",
zIndex:"10"
}}
>
{
showPassword
?
<FaEyeSlash size={20}/>
:
<FaEye size={20}/>
}
</span>

</div>

</div>

<button
className="btn btn-primary btn-lg w-100"
onClick={handleLogin}
>
Login
</button>

</div>

</div>

</div>

</div>

</div>
);
}

export default Login;