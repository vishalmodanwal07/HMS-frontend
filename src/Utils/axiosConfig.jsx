import axios from "axios";
import { BASE_URL } from "./apiEndpoints";

const axiosConfig = axios.create({
    baseURL : BASE_URL,
    headers : {
       "Content-Type": "application/json",
        Accept : "application/json"
    }
});



//requset interceptor

axiosConfig.interceptors.request.use((config)=>{
   if(config.url?.includes("/auth")) return config
   else{
    try {
     const accessToken = localStorage.getItem("token");
     if(accessToken){
         config.headers.Authorization= `Bearer ${accessToken}`;
     }
     return config;
   } catch (error) {
      return Promise.reject(error);
   }
}
})

//responce interceptor
axiosConfig.interceptors.response.use((response)=>{
   try {
     return response
   } catch (error) {
       if(error.response.status === 401){
        window.location.href = "/login";
       }else if(error.response.status === 500){
        console.error("Server error Please try again later");
       }else if(error.code ==="ECONNABORTED"){
        console.log("request timeout , Please try again")
       }else{
        return Promise.reject(error);
       }
   }
});
export default axiosConfig;