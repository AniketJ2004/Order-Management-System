import axios from "axios";

const BASE_URL="http://localhost:9191";

export const login=(username,password)=>{
    return axios.post(`${BASE_URL}/auth/login`,null,
        {
            params:{
            username,
            password
        }
        }
    );
};