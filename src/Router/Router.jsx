import { createBrowserRouter } from "react-router";
import Root from "../Component/Root/Root";
import Home from "../Pages/Home/Home";
import AppDetails from "../Pages/AppDetails/AppDetails";
import Apps from "../Pages/Apps/Apps";
import { Suspense } from "react";
import { RotateLoader } from "react-spinners";
import Error from "../Pages/Error/Error";
import Installation from "../Pages/Installation/Installation";

const appsPromise = fetch('/AppsData.json').then(res=> res.json())

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children:[
        {
            path: '/',
            Component: Home
        },
        {
          path: 'appDetails/:userId',
          loader: ()=> fetch('/AppsData.json'),
          Component: AppDetails
        },
        {
          path: 'apps',
          element: <Suspense fallback={<div className="flex items-center justify-center"><RotateLoader color="#8600da" loading /></div>}>
            <Apps appsPromise={appsPromise}></Apps></Suspense>

        },
        {
          path: 'installation',
          Component: Installation
        }
        ,
        {
          path: "*",
          Component: Error
        }
    ]
  },
]);