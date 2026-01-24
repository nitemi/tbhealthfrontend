import axios from 'axios';

// Use relative path so it works on same host (dev or prod)
const api = axios.create({
  baseURL: '/api', // relative path
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add JWT token to headers if present
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => Promise.reject(error));

// Handle errors globally (optional)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      // Unauthorized → clear token and redirect if needed
      localStorage.removeItem('token');
      // window.location.href = '/login'; // uncomment if redirect desired
    }
    return Promise.reject(error);
  }
);

export default api;




















// import axios from 'axios';

// const api = axios.create({
//     baseURL: 'https://tbhealthpaye-001-site1.ktempurl.com/api',
//     headers: {
//         'Content-Type': 'application/json',
//     },
// });

// // Add a request interceptor to add the JWT token to headers
// api.interceptors.request.use(
//     (config) => {
//         const token = localStorage.getItem('token');
//         if (token) {
//             config.headers.Authorization = `Bearer ${token}`;
//         }
//         return config;
//     },
//     (error) => {
//         return Promise.reject(error);
//     }
// );

// // Add a response interceptor to handle errors (e.g., unauthorized)
// api.interceptors.response.use(
//     (response) => response,
//     (error) => {
//         if (error.response && error.response.status === 401) {
//             // Handle unauthorized (e.g., clear token and redirect to login)
//             localStorage.removeItem('token');
//             // window.location.href = '/login'; 
//         }
//         return Promise.reject(error);
//     }
// );

// export default api;
