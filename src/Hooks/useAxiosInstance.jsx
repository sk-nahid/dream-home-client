import axios from 'axios';


const axiosInstance = axios.create({
    baseURL: 'https://dream-home-server-rho.vercel.app',
    // withCredentials: true
})



const useAxiosInstance = () => {
    

    return axiosInstance
};

export default useAxiosInstance;