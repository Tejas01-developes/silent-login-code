import axios, { AxiosError } from "axios";
import {getaccess,setaccess,clearaccess} from '../lib/token'


const api=axios.create({
    baseURL:"http://localhost:4000/apis",
    withCredentials:true,
    timeout:10000,
    headers:{
        "Content-Type":"application/json"
    }
})

api.interceptors.request.use(
  
    (config)=>{
        const token=getaccess();
        if(token){
            console.log("access",token);
        config.headers.Authorization=`Bearer ${token}`
       
        }
        return config
    },
    (error)=>{
        return Promise.reject(error)
    }
)




api.interceptors.response.use(

    (response) => {
        return response;
    },

    async (error: AxiosError) => {

        const originalRequest = error.config as RetryRequestConfig;

        if (
            error.response?.status === 401 &&
            !originalRequest._retry
        ) {

            originalRequest._retry = true;

            try {

                const res = await api.post("/refresh");

                setaccess(res.data.access);

                originalRequest.headers.Authorization =
                    `Bearer ${res.data.access}`;

                return api(originalRequest);

            } catch (err) {

               clearaccess();

                return Promise.reject(err);

            }

        }

        return Promise.reject(error);

    }

);


export default api