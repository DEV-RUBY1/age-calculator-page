//import react context, state management hooks
import { createContext, useState, useEffect } from "react";

//import a pre-configuration axios instance for making Api requests
import axiosInstance from "../utils/axiosConfig";

//import react hot toast for displaying notification
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

//export the context to be use in other components
export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  //state to store user information ,initially set to null
  const [user, setUser] = useState(null);
  //state to store the authentication token... initialise with the token from localstorage or null
  const [token, setToken] = useState(
    () => JSON.parse(localStorage.getItem("token")) || null
  );

  //state to track wether an authentication request is in progress
  const [authenticating, setAuthenticating] = useState(false);

  //initialise usenavigate to navigate programatically
  const navigate = useNavigate();

  const handleRegisterUser = async (formData) => {
    //sets authentication state to true while the registration request is in progress
    setAuthenticating(true);

    try {
      const { data } = await axiosInstance.post("/api/auth/register", formData);
      toast.success("Registration Successful");
      localStorage.setItem("token", JSON.stringify(data.token));
      setToken(data.token);
      setUser({ id: data.id });
      navigate("/");
    } catch (error) {
      handleAuthError(error);
    } finally {
      //resrts the authentication state to false once the request
      setAuthenticating(false);
    }
  };

  const handleLoginUser = async (formData) => {
    //sets authentication state to true while the registration request is in progress
    setAuthenticating(true);

    try {
      const { data } = await axiosInstance.post(
        "/api/auth/login",
        formData
      );
      toast.success("Welcome Back");
      localStorage.setItem("token", JSON.stringify(data.token));
      setToken(data.token);
      setUser({ id: data.id });
      navigate("/");
    } catch (error) {
      handleAuthError(error);
    } finally {
      //resrts the authentication state to false once the request
      setAuthenticating(false);
    }
  };

  const handleGetUser = async () => {
    //sends a post request to get the user data with the token includes in the authentication header
    try {
      const { data } = await axiosInstance.post(
        "/api/auth/user",
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      //updates the user state with the recieved data
      setUser(data);
    } catch (error) {
      handleAuthError(error);
    }
  };

  const handleLogout = () => {
    setUser(null);
    setToken(null);

    localStorage.removeItem("token");

    toast.success("See you Soon");

    navigate("/login");
  };

  const handleAuthError = (error) => {
    if (error.response) {
      toast.error(error.response.data.message);
    } else {
      toast.error("Something went wrong");
    }
  };

  useEffect(() => {
    handleGetUser;
  }, [token]);

  const contextData = {
    user,
    token,
    handleRegisterUser,
    handleLoginUser,
    authenticating,
    handleGetUser,
    handleLogout,
  };

  return (
    <AuthContext.Provider value={contextData}>{children}</AuthContext.Provider>
  );
};
