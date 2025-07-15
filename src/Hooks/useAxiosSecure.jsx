import { useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import useAuth from './useAuth';

const axiosSecure = axios.create({
    baseURL: 'https://dream-home-server-rho.vercel.app',
    withCredentials: true, 
});

const useAxiosSecure = () => {
    const navigate = useNavigate();
    const { user, logOut } = useAuth();

    useEffect(() => {
        const reqInterceptor = axiosSecure.interceptors.request.use(config => {
            if (user?.accessToken) {
                config.headers.Authorization = `bearer ${user.accessToken}`;
            }
            return config;
        }, error => Promise.reject(error));

        const resInterceptor = axiosSecure.interceptors.response.use(
            res => res,
            async error => {
                const status = error?.response?.status;
                if (status === 403) {
                    // navigate('/forbidden');
                } else if (status === 401) {
                    
                    await logOut();
                    navigate('/login');
                }
                return Promise.reject(error);
            }
        );

        return () => {
            axiosSecure.interceptors.request.eject(reqInterceptor);
            axiosSecure.interceptors.response.eject(resInterceptor);
        };
    }, [user, logOut, navigate]);

    return axiosSecure;
};

export default useAxiosSecure;
