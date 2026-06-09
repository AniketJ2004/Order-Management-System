import { useEffect,useState }
from "react";

import { getProducts }
from "../../services/productService";

import { deleteProduct } 
from "../../services/productService";

import { useNavigate,Navigate } from "react-router-dom";
import { toast } from "react-toastify";

function ViewProducts()
{
 const [products,
 setProducts]=
 useState([]);

 const [search,setSearch]=
 useState("");

 const navigate=
 useNavigate();

 if (!localStorage.getItem("token")) {
    return <Navigate to="/"replace/>
 }

 useEffect(()=>{
  loadProducts();
 },[]);

 const loadProducts=
 async()=>
 {
  try
  {
   const response=
   await getProducts();

   setProducts(
   response.data
   );
  }

  catch(error)
  {
   console.log(error);
  }
 };

 const handleDelete = async(id) =>
{
 try
 {
  if(window.confirm("Are you sure you want to delete this product?"))
  {
   await deleteProduct(id);

   toast.success(
   "Product Deleted Successfully"
   );

   await loadProducts();
  }
 }
 catch(error)
 {
   console.log(error);

   toast.error(
   "Failed To Delete Product"
   );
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
📦 Product Management
</h1>

<button
className="btn btn-success"
onClick={()=>
navigate("/add-product")
}
>
+ Add Product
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
placeholder="🔍 Search Product"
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

<th>ID</th>

<th>Product Name</th>

<th>Price</th>

<th>Quantity</th>

<th>Actions</th>

</tr>

</thead>

<tbody>

{
products
.filter(product =>
product.productName
.toLowerCase()
.includes(search.toLowerCase())
).map(
(product)=>(

<tr
key={product.id}
>

<td>
{product.id}
</td>

<td>
{product.productName}
</td>

<td>
₹ {product.price}
</td>

<td>

<span
className="badge bg-primary"
>
{product.quantity}
</span>

</td>

<td>

<button
className="btn btn-warning btn-sm me-2"
onClick={()=>
navigate("/update-product")
}
>
Update
</button>

<button
className="btn btn-danger btn-sm"
onClick={()=>
handleDelete(
product.id
)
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

export default ViewProducts;