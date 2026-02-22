import { createBrowserRouter } from "react-router-dom";
import Login from "../pages/login";
import RegisterPages from "../pages/RegisterPages";
import HomePages from "../pages/HomePages";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <HomePages />
    },
    {
        path: "/login",
        element: <Login />
    },
    {
        path: "/register",
        element: <RegisterPages />
    },
]);