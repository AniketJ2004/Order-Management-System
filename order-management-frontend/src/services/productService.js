import axios from "axios";

const BASE_URL =
"http://localhost:8081";

export const getProducts=
()=>
{
 return axios.get(
 `${BASE_URL}/product/fetch`,
 {
  headers:
  {
   Authorization:
   `Bearer ${localStorage.getItem("token")}`
  }
 }
 );
};

export const addProduct=
(product)=>
{
 return axios.post(
 `${BASE_URL}/product/add`,
 product,
 {
  headers:
  {
   Authorization:
   `Bearer ${localStorage.getItem("token")}`
  }
 }
 );
};

export const deleteProduct=
(id)=>
{
 return axios.delete(
 `${BASE_URL}/product/delete/${id}`,
 {
   headers:
   {
   Authorization:
   `Bearer ${localStorage.getItem("token")}`
   }
  }
 );
};

export const updateProduct=
(id,product)=>
{
    return axios.put(
        `${BASE_URL}/product/update/${id}`,
        product,
        {
            headers:
            {
                Authorization:
                `Bearer ${localStorage.getItem("token")}`
            }
        }
    );
};

export const getProductCount=
()=>
{
    return axios.get(
        `${BASE_URL}/product/count`,
        {
            headers:
            {
                Authorization:
                `Bearer ${localStorage.getItem("token")}`
            }
        }
    );
};