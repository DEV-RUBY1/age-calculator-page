import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Searchbar from "../components/Searchbar";
import useAuth from "../hooks/useAuth";
import { useEffect } from "react";

const RootLayout = () => {
  // destructure "handleGetUser" function from the useAuth hook.
  const { handleGetUser } = useAuth();

  // Calls "handleGetUser" when the component mounts to fetch user data
  useEffect(() => {
    handleGetUser();
  }, [handleGetUser]);

  return (
    <div>
      <Sidebar />
      <div className="relative lg:ms-[164px]">
        <Searchbar />
        <Outlet />
      </div>
    </div>
  );
};

export default RootLayout;
