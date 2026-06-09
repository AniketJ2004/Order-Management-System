import { useState } from "react";

import { addOrder } from "../../services/orderService";
import { Navigate } from "react-router-dom";
import { toast } from "react-toastify";

function AddOrder()
{
    const[id,setId]=useState("");
    const[userid,setUserid]=useState("");
    const[productid,setProductid]=useState("");
    const[quantity,setQuantity]=useState("");

    if (!localStorage.getItem("token")) {
        return <Navigate to="/"replace/>
    }

    const handleSave=
    async()=>
    {
        try {
            await addOrder(
                {
                    id,
                    userid,
                    productid,
                    quantity
                }
            );

           toast.success("Order Added Successfully");
            setId("");
            setUserid("");
            setProductid("");
            setQuantity("");
        } catch (error) {
         console.log(error);
         console.log(error.response?.data);

         toast.error("Order Add Failed");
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

<h2 className="text-center fw-bold mb-4">
🛒 Add Order
</h2>

<div className="mb-3">

<label className="form-label">
Order ID
</label>

<input
type="number"
className="form-control"
placeholder="Enter Order ID"
value={id}
onChange={(e)=>setId(e.target.value)}
/>

</div>

<div className="mb-3">

<label className="form-label">
User ID
</label>

<input
type="number"
className="form-control"
placeholder="Enter User ID"
value={userid}
onChange={(e)=>setUserid(e.target.value)}
/>

</div>

<div className="mb-3">

<label className="form-label">
Product ID
</label>

<input
type="number"
className="form-control"
placeholder="Enter Product ID"
value={productid}
onChange={(e)=>setProductid(e.target.value)}
/>

</div>

<div className="mb-4">

<label className="form-label">
Quantity
</label>

<input
type="number"
className="form-control"
placeholder="Enter Quantity"
value={quantity}
onChange={(e)=>setQuantity(e.target.value)}
/>

</div>

<button
className="btn btn-success w-100"
onClick={handleSave}
>
Save Order
</button>

</div>

</div>

</div>
);
}

export default AddOrder;