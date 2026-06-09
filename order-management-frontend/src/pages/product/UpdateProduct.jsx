import { useState } from "react";
import { updateProduct } from "../../services/productService";
import { useNavigate, Navigate } from "react-router-dom";
import { toast } from "react-toastify";

function UpdateProduct()
{
 const [id,setId]=useState("");
 const [productName,setProductName]=useState("");
 const [price,setPrice]=useState("");
 const [quantity,setQuantity]=useState("");

 if (!localStorage.getItem("token")) {
  return <Navigate to="/"replace/>
 }

 const handleUpdate = async() =>
 {
  try
  {
   await updateProduct(
    id,
    {
     id,
     productName,
     price,
     quantity
    }
   );

   toast.success("Product Updated Successfully");
   setId("");
   setProductName("");
   setPrice("");
   setQuantity("");
  }

  catch(error)
  {
    console.log(error);
   console.log(error.response?.data);

   toast.error("Failed To Update Product");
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
 ✏️ Update Product
 </h2>

 <div className="mb-3">

 <label className="form-label">
 Product ID
 </label>

 <input
 type="number"
 className="form-control"
 placeholder="Enter Product Id"
 value={id}
 onChange={(e)=>
 setId(e.target.value)
 }
 />

 </div>

 <div className="mb-3">

 <label className="form-label">
 Product Name
 </label>

 <input
 type="text"
 className="form-control"
 placeholder="Enter Product Name"
 value={productName}
 onChange={(e)=>
 setProductName(e.target.value)
 }
 />

 </div>

 <div className="mb-3">

 <label className="form-label">
 Price
 </label>

 <input
 type="number"
 className="form-control"
 placeholder="Enter Price"
 value={price}
 onChange={(e)=>
 setPrice(e.target.value)
 }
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
 onChange={(e)=>
 setQuantity(e.target.value)
 }
 />

 </div>

 <button
 className="btn btn-warning w-100"
 onClick={handleUpdate}
 >
 Update Product
 </button>

 </div>

 </div>

 </div>
 );
}

export default UpdateProduct;