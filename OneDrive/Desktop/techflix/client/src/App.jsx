import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { lazy, Suspense } from "react";
//import "bootstrap/dist/css/bootstrap.min.css";
const Home = lazy(() => import("./Pages/Home/Home"));
const Movies = lazy(() => import("./Pages/Movies"));
const TvSeries = lazy(() => import("./Pages/TvSeries"));
const SignIn = lazy(() => import("./Pages/SignIn"));
const SignUp = lazy(() => import("./Pages/SignUp"));
const Bookmarked = lazy(() => import("./Pages/Bookmarked"));
const RootLayout = lazy(() => import("./layout/RootLayout"));
const AuthLayout = lazy(() => import("./layout/AuthLayout"));
const Error = lazy(() => import("./Pages/Error"));
import { Toaster } from "react-hot-toast";
import { AuthProvider } from "./context/AuthContext";
import Loading from "./utils/Loading";

const preFetch = (importFn) =>{
  importFn()
}

function App() {
  return (
    <>
      <Router>
        <Toaster position="top-right" />
        <AuthProvider>
          <Suspense fallback={<Loading/>}>
            <Routes>
              <Route element={<RootLayout />}>
                <Route path="/" element={<Home />} />
                <Route path="/movies" element={<Movies />} />
                <Route path="/tvseries" element={<TvSeries />} />
                <Route path="/bookmark" element={<Bookmarked />} />
              </Route>

              <Route element={<AuthLayout />}>
                <Route path="/signin" element={<SignIn />} />
                <Route path="/signup" element={<SignUp />} />
              </Route>
              <Route path="*" element={<Error />} />
            </Routes>
          </Suspense>
        </AuthProvider>
      </Router>
    </>
  );
}

export default App;
// https://movie-project-backend-nhbv.onrender.com
