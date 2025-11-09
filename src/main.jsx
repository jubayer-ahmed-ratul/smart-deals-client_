import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import RootLayout from './components/layouts/RootLayout.jsx';
import Home from './components/Home/Home.jsx';
import AllProducts from './components/AllProducts/AllProducts.jsx';
import AuthProvider from './context/AuthProvider.jsx';
import Register from './components/Register/Register.jsx';
import Login from './components/Login/Login.jsx';
import ProductDetail from './components/ProductDetail/ProductDetail.jsx';
import MyProducts from './components/myProducts/MyProducts.jsx';
import MyBids from './components/mYbIDS/MyBids.jsx';
import PrivateRoute from './Routes/PrivateRoute.jsx';

const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />, // Component -> element
    children: [
      { 
        index: true,
        element: <Home /> // Component -> element
      },
      {
        path: 'allProducts',
        element: <AllProducts />
      },
      {
        path: 'register',
        element: <Register/>
      },
      {
        path: 'login',
        element: <Login/>
      },
      {
        path: 'myProducts',
        element:  <PrivateRoute><MyProducts></MyProducts></PrivateRoute>
      },
      {
        path: 'myBids',
        element:<PrivateRoute> <MyBids></MyBids></PrivateRoute>
      },
      {
        path: 'productDetail/:id',
        loader:({params})=>fetch(`http://localhost:3000/products/${params.id}`),
       element:<PrivateRoute><ProductDetail></ProductDetail></PrivateRoute>
      }
    ]
  }
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </StrictMode>
);
