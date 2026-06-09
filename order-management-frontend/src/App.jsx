import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import {
BrowserRouter,
Routes,
Route
}
from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import ViewUsers from "./pages/user/ViewUsers";
import AddUser from "./pages/user/AddUser";
import UpdateUser from "./pages/user/UpdateUser";
import ViewProducts from "./pages/product/ViewProducts";
import AddProduct from "./pages/product/AddProduct";
import UpdateProduct from "./pages/product/UpdateProduct";
import ViewOrders from "./pages/order/ViewOrders";
import AddOrder from "./pages/order/AddOrder";
import UpdateOrder from "./pages/order/UpdateOrder";
import "./App.css";

function App()
{
 return(
  <BrowserRouter>

   <Routes>

    <Route
     path="/"
     element={<Login/>}
    />

    <Route
     path="/dashboard"
     element={<Dashboard/>}
    />

    <Route
    path="/users"
    element={<ViewUsers/>}
    />

    <Route
    path="/add-user"
    element={<AddUser/>}
    />

    <Route
    path="/update-user"
    element={<UpdateUser/>}/>

    <Route
    path="/products"
    element={<ViewProducts/>}/>

    <Route
    path="/add-product"
    element={<AddProduct/>}
    />

    <Route
    path="/update-product"
    element={<UpdateProduct/>}
    />

    <Route
    path="/orders"
    element={<ViewOrders/>}
    />

    <Route
    path="/add-order"
    element={<AddOrder/>}
    />

    <Route
    path="/update-order"
    element={<UpdateOrder/>}    
    />

   </Routes>
   <ToastContainer />
  </BrowserRouter>
 );
}

export default App;