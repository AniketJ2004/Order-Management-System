import axios from "axios";

const BASE_URL =
"http://localhost:8082";

export const getOrders=
()=>
{
 return axios.get(
 `${BASE_URL}/order/fetch`
 );
};

export const addOrder=
(order)=>
{
 return axios.post(
 `${BASE_URL}/order/add`,
 order
 );
};

export const deleteOrder=
(id)=>
{
 return axios.delete(
 `${BASE_URL}/order/delete/${id}`
 );
};

export const updateOrder=
(id,order)=>
{
 return axios.put(
 `${BASE_URL}/order/update/${id}`,
 order
 );
};

export const getOrderCount=
()=>
{
    return axios.get(
        `${BASE_URL}/order/count`
    );
};