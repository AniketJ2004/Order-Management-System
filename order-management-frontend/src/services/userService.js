import axios from "axios";

const BASE_URL =
"http://localhost:9191";

export const getUsers =
()=>
{
 return axios.get(
 `${BASE_URL}/user/fetch`,
 {
  headers:
  {
   Authorization:
   `Bearer ${localStorage.getItem("token")}`
  }
 }
 );
};

export const addUser =
(user)=>
{
 return axios.post(
 `${BASE_URL}/user/add`,
 user,
 {
  headers:
  {
   Authorization:
   `Bearer ${localStorage.getItem("token")}`
  }
 }
 );
};

export const deleteUser =
(id)=>
{
 return axios.delete(
 `${BASE_URL}/user/delete/${id}`,
 {
  headers:
  {
   Authorization:
   `Bearer ${localStorage.getItem("token")}`
  }
 }
 );
};

export const updateUser =
(id,user)=>
{
    return axios.put(
        `${BASE_URL}/user/update/${id}`,
        user,
        {
            headers:
            {
                Authorization:
                `Bearer ${localStorage.getItem("token")}`
            }
        }
    );
};

export const getUserCount=
()=>
{
    return axios.get(
        `${BASE_URL}/user/count`,
        {
            headers:
            {
                Authorization:
                `Bearer ${localStorage.getItem("token")}`
            }
        }
    );
};