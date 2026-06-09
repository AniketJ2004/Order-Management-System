import { useEffect,useState }
from "react";

import { useNavigate,Navigate } from "react-router-dom";

import {
getOrders,
deleteOrder
}
from "../../services/orderService";
import { toast } from "react-toastify";

function ViewOrders()
{
 const [orders,
 setOrders]=
 useState([]);

 const [search,setSearch]=
 useState("");

 const navigate=
 useNavigate();

 if (!localStorage.getItem("token")) {
    return <Navigate to="/"replace/>
 }

 useEffect(()=>{
  loadOrders();
 },[]);

 const loadOrders=
 async()=>
 {
  try
  {
   const response=
   await getOrders();

   setOrders(
   response.data
   );
  }

  catch(error)
  {
   console.log(error);
  }
 };

 const handleDelete=
 async(id)=>
 {
  try
  {
   if(window.confirm("Are you sure you want to delete this order?"))
{
 await deleteOrder(id);

 toast.success("Order Deleted Successfully");

 await loadOrders();
}
  }

  catch(error)
  {
    console.log(error);
   console.log(error.response?.data);

   toast.error(
      "Failed To Delete Order");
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
🛒 Order Management
</h1>

<button
className="btn btn-success"
onClick={()=>
navigate("/add-order")
}
>
+ Add Order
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
className="from-control mb-3"
placeholder="🔍 Search Order"
value={search}
onChange={(e)=>
   setSearch(e.target.value)
}/>

<div className="table-responsive">

<table
className="table table-hover table-light align-middle"
>

<thead className="table-dark">

<tr>

<th>Order ID</th>

<th>User ID</th>

<th>Product ID</th>

<th>Quantity</th>

<th>Total Price</th>

<th>Actions</th>

</tr>

</thead>

<tbody>

{
orders
.filter(order =>
order.id.toString().includes(search) ||
order.userid.toString().includes(search) ||
order.productid.toString().includes(search)
)
.map(
(order)=>(

<tr
key={order.id}
>

<td>
{order.id}
</td>

<td>
{order.userid}
</td>

<td>
{order.productid}
</td>

<td>

<span
className="badge bg-primary"
>
{order.quantity}
</span>

</td>

<td>
₹ {order.totalprice}
</td>

<td>

<button
className="btn btn-warning btn-sm me-2"
onClick={()=>
navigate("/update-order")
}
>
Update
</button>

<button
className="btn btn-danger btn-sm"
onClick={()=>
handleDelete(order.id)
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

export default ViewOrders;