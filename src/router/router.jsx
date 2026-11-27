import { createBrowserRouter } from "react-router-dom";

import MainLayout from "../layout/MainLayout";

import Home from "../pages/Home";
import Favorite from "../pages/Favorite";
import Login from "../pages/Login";
import Register from "../pages/Register";
import ArtistDashboard from "../pages/ArtistDashboard";
import Library from "../pages/Library";

const router = createBrowserRouter([
    {
        path: "/",
        element: <MainLayout/>,
        children:[
            {
                index : true,
                element: <Home/>
            },
            {
                path:"favorite",
                element: <Favorite/>
            },
            {
                path:"Login",
                element:<Login/>
            },
            {
                path:"register",
                element:<Register/>
            },
            {
                path:"artist-dashboard",
                element:<ArtistDashboard/>
            },
            {
                path:"library",
                element:<Library/>
            }
        ]
    }
])

export default router