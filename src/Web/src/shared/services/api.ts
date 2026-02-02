import axios from 'axios';

export const apiAuth = axios.create({
    baseURL: 'http://localhost:5001/api'
});

export const apiTasks = axios.create({
    baseURL: 'http://localhost:5002/api'
});

const authInterceptor = (config: any) => {
    const token = localStorage.getItem('workly_token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
};

apiAuth.interceptors.request.use(authInterceptor);
apiTasks.interceptors.request.use(authInterceptor);