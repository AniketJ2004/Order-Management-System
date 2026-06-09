import { useState } from "react";

import { updateOrder } from "../../services/orderService";
import { useNavigate,Navigate} from "react-router-dom";

function UpdateOrder()
{
    const[id,setId]=useState("");
    const[userid,setUserid]=useState("");
    const[productid,setProductid]=useState("");
    const[quantity,setQuantity]=useState("");

    const navigate = useNavigate();

    if (!localStorage.getItem("token")) {
        return <Navigate to="/"replace/>;
    }

    const handleUpdate=
    async()=>
    {
        try {
            await updateOrder(
                id,
                {
                    id,
                    userid,
                    productid,
                    quantity
                }
            );

           toast.success("Order Updated Successfully");

            setId("");
            setUserid("");
            setProductid("");
            setQuantity("");

            navigate("/orders")
        } catch (error) {
            console.log();

           toast.error("Failed To Update Order");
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
🛒 Update Order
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
className="btn btn-warning w-100"
onClick={handleUpdate}
>
Update Order
</button>

</div>

</div>

</div>
);
}

export default UpdateOrder;