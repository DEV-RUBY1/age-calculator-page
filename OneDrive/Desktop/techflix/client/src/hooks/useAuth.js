import { useContext } from "react"
import { AuthContext } from "../context/AuthContext";


const useAuth = () => {
    //use the usecontext hook from react for accessig context values
    const authContext = useContext(AuthContext);
    //throw an error
    if (!authContext) {
        throw new Error("useAuth must be use within an Authprovider")
    }
    //return the context value,which includes user data and authentication methods
    return authContext
}
//export the useAuth hook for use in other components
export default useAuth;