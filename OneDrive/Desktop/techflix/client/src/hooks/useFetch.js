import { useEffect, useState } from "react";
import axiosInstance from "../utils/axiosConfig";
import toast from "react-hot-toast";

export const useFetch = (url, token) => {
  //initialise state to store the fetch data
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  // async function to fetch data from axionInstance (where weprovided our endpoint)
  const fetchData = async () => {
    try {
      const response = await axiosInstance.get(url, {
        headers: {
          Authorization: token ? `Bearer ${token}` : null,
          //sets Authorization header if token is provided
        },
      });
      //update the "data" state with the data retrieved from the api response
      setData(response.data.data);
    } catch (error) {
      //handle any error that occur during the fetch operation
      handleError(error)
    } finally {
      // sets "loading" to false once the fetch operation is complete
      setLoading(false);
    }
  };
  //function to handle errors.

  const handleError = (error) => {
    //set a specific message for network error
    if (error.message === "Network Error") {
      setError("Server is down, please refresh");
    }
    if (error.message?.status === 401) {
    }
    //sets a generic error message for each errors
    setError("something went wrong");
  };

  //function to remove the bookmark status of a movie
  const toogleAddBookmark = (movieId, userId) => {
    //update the movie object in the datadase to clear the bookmarkedby if the movie matches
    const updatedData = data.map((movie) =>
      movie._id === movieId ? { ...movie, bookmarkedBy: [userId] } : movie
    );
    //updates the data state with the modified list
    setData(updatedData);

    toast.success("Movie Bookmarked ");
  };

  const toogleRemoveBookmark = (movieId) => {
    //update the movie object in the datadase to clear the bookmarkedby if the movie matches
    const updatedData = data.map((movie) =>
      movie._id === movieId ? { ...movie, bookmarkedBy: [] } : movie
    );
    //updates the data state with the modified list
    setData(updatedData);

    toast.success("Movie Romoved");
  };

  //Async function to gandle adding a movie to bookmark
  const handleAddBookmark = async (movieId, token, userId) => {
    if (!userId) {
      return toast.error("Login to Bookmark");
    }
    //update the bookmark status locally before making the api request
    try {
      toogleAddBookmark(movieId, userId);
      //set authorization header from the api request
      await axiosInstance.get(`/api/bookmark/add/${movieId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
    } catch (error) {
      toast.error("Login to Bookmark");
    }
  };

  const handleRemoveBookmark = async (movieId, token,userId) => {
    //update the bookmark status locally before making the api request
    try {
      toogleRemoveBookmark(movieId, userId);
      //set authorization header from the api request
      await axiosInstance.get(`/api/bookmark/remove/${movieId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
    } catch (error) {
      toast.error("Bookmark could not be removed");
    }
  };

  const updateUI = async (action, movieId, token, userId) => {
    if (action === "add") {
      handleAddBookmark(movieId, token, userId);
    } else {
      handleRemoveBookmark(movieId, token);
    }
  };
  
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      fetchData();
    }, 5000);

    return () => clearTimeout(timeoutId);
  }, [url]);

  return { data, error, loading, updateUI };
};
