import axios from "axios";

//connect our end point to axios
const axiosInstance = axios.create({
  baseURL: "https://movie-project-backend-nhbv.onrender.com",
});

// adding a error response interceptors incase of error while fetching using axios

axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error("Axios error", error);
    return Promise.reject(error);
  }
);
//setting default headera if token is available
const token = localStorage.getItem("token");

if (token) {
  axiosInstance.defaults.headers.common["Authorization"] = `Bearer ${token}`;
}
//setting a defualt timeout for request
axiosInstance.defaults.timeout = 20000; //timeout in 20 sec

export default axiosInstance;
