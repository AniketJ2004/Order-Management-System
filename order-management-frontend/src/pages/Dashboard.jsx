import { useEffect, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";

import {
 FaUsers,
 FaBoxOpen,
 FaShoppingCart,
 FaSignOutAlt
} from "react-icons/fa";

import { getUserCount } from "../services/userService";
import { getProductCount } from "../services/productService";
import { getOrderCount } from "../services/orderService";

function Dashboard()
{
 const username = localStorage.getItem("username");

 const navigate = useNavigate();

 if (!localStorage.getItem("token")) {
    return <Navigate to="/"/>
 }

 const [userCount,setUserCount] = useState(0);
 const [productCount,setProductCount] = useState(0);
 const [orderCount,setOrderCount] = useState(0);

 useEffect(()=>
 {
  loadUserCount();
  loadProductCount();
  loadOrderCount();
 },[]);

 const loadUserCount = async() =>
 {
  try
  {
   const response =
   await getUserCount();

   setUserCount(response.data);
  }
  catch(error)
  {
   console.log(error);
  }
 };

 const loadProductCount = async() =>
 {
  try
  {
   const response =
   await getProductCount();

   setProductCount(response.data);
  }
  catch(error)
  {
   console.log(error);
  }
 };

 const loadOrderCount = async() =>
 {
  try
  {
   const response =
   await getOrderCount();

   setOrderCount(response.data);
  }
  catch(error)
  {
   console.log(error);
  }
 };

 const handleLogout=
 async()=>
 {
    localStorage.removeItem("token");
    navigate("/")
 }

 return(
 <div
 className="container-fluid min-vh-100"
 style={{
  background:
  "linear-gradient(135deg,#0f172a,#1e293b,#334155)"
 }}
 >

 <div className="row">

 {/* Sidebar */}

 <div
 className="col-lg-2 col-md-3 col-sm-12 text-white p-4"
 style={{
  background:
  "rgba(255,255,255,0.08)",
  backdropFilter:
  "blur(10px)",
  minHeight:"100vh"
 }}
>

 <h2 className="fw-bold text-center mb-5">
 OMS
 </h2>

 <button
 className="btn btn-light w-100 mb-3 fw-bold"
 onClick={()=>
 navigate("/users")
 }
 >
 Users
 </button>

 <button
 className="btn btn-light w-100 mb-3 fw-bold"
 onClick={()=>
 navigate("/products")
 }
 >
 Products
 </button>

 <button
 className="btn btn-light w-100 mb-3 fw-bold"
 onClick={()=>
 navigate("/orders")
 }
 >
 Orders
 </button>

 </div>

 {/* Main Content */}

 <div className="col-lg-10 col-md-9 col-sm-12 p-4">

 <div
 className="d-flex flex-column flex-md-row justify-content-between align-items-center mb-4"
>

 <div>

 <h1 className="text-white fw-bold">
 Order Management System
 </h1>

 <p className="text-light">
 Welcome, {username}
 </p>

 </div>

 <button
 className="btn btn-danger"
 onClick={handleLogout}
>
 Logout
</button>

 </div>

 {/* Statistics */}

 <div className="row">

<div className="col-lg-4 col-md-6 col-sm-12 mb-4">

 <div
 className="card border-0 shadow-lg text-white"
 style={{
 background:
 "linear-gradient(135deg,#2563eb,#1d4ed8)"
 }}
 >

 <div className="card-body text-center">

 <FaUsers size={40}/>

 <h2 className="mt-3">
 {userCount}
 </h2>

 <p>
 Total Users
 </p>

 </div>

 </div>

 </div>

<div className="col-lg-4 col-md-6 col-sm-12 mb-4">

 <div
 className="card border-0 shadow-lg text-white"
 style={{
 background:
 "linear-gradient(135deg,#16a34a,#15803d)"
 }}
 >

 <div className="card-body text-center">

 <FaBoxOpen size={40}/>

 <h2 className="mt-3">
 {productCount}
 </h2>

 <p>
 Total Products
 </p>

 </div>

 </div>

 </div>

 <div className="col-lg-4 col-md-6 col-sm-12 mb-4">

 <div
 className="card border-0 shadow-lg text-white"
 style={{
 background:
 "linear-gradient(135deg,#f59e0b,#d97706)"
 }}
 >

 <div className="card-body text-center">

 <FaShoppingCart size={40}/>

 <h2 className="mt-3">
 {orderCount}
 </h2>

 <p>
 Total Orders
 </p>

 </div>

 </div>

 </div>

 </div>

 {/* Quick Actions */}

 <h3 className="text-white mb-4">
 Quick Actions
 </h3>

 <div className="row">

 <div className="col-lg-4 col-md-6 col-sm-12 mb-3">
 <button
 className="btn btn-primary w-100 p-3"
 onClick={()=>
 navigate("/add-user")
 }
 >
 Add User
 </button>
 </div>

 <div className="col-lg-4 col-md-6 col-sm-12 mb-3">
 <button
 className="btn btn-info w-100 p-3"
 onClick={()=>
 navigate("/users")
 }
 >
 View Users
 </button>
 </div>

 <div className="col-lg-4 col-md-6 col-sm-12 mb-3">
 <button
 className="btn btn-success w-100 p-3"
 onClick={()=>
 navigate("/add-product")
 }
 >
 Add Product
 </button>
 </div>

<div className="col-lg-4 col-md-6 col-sm-12 mb-3">
 <button
 className="btn btn-warning w-100 p-3"
 onClick={()=>
 navigate("/products")
 }
 >
 View Products
 </button>
 </div>

 <div className="col-lg-4 col-md-6 col-sm-12 mb-3">
 <button
 className="btn btn-secondary w-100 p-3"
 onClick={()=>
 navigate("/orders")
 }
 >
 View Orders
 </button>
 </div>

 <div className="col-lg-4 col-md-6 col-sm-12 mb-3">
 <button
 className="btn btn-danger w-100 p-3"
 onClick={()=>
 navigate("/add-order")
 }
 >
 Add Order
 </button>
 </div>

 </div>

 </div>

 </div>

 </div>
 );
}

export default Dashboard;