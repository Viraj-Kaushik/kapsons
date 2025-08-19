import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import { createBrowserRouter, RouterProvider } from 'react-router-dom'

import {Login, Signup, Contact} from './components/index.js'
import AllProducts from './pages/All-products';


import { AuthProvider } from './context/AuthContext.jsx';
import AddProductForm from './components/Add-Product-Form.jsx';
import { AddProductProvider } from './context/AddProductContext.jsx';
import ProductDisplay from './pages/DisplayProduct.jsx';
import DisplayCategory from './Categories/DisplayCategory.jsx';

const router = createBrowserRouter([
  {
    path: "/",
    element:  <AuthProvider>
                  <AddProductProvider>
                        <App />
                  </AddProductProvider>
              </AuthProvider>,
    children: [

      {
        path: "/home",
        element: <AllProducts />,
      },
      {
        path: "/",
        element: <AllProducts />,
      },
      {
        path: "/our-products",
        element: <AllProducts />,
      },
      {
        path:"/login",
        element: <Login />
      },
      {
        path:"/signup",
        element: <Signup />
      },
      {
        path:"our-products/:category",
        element: <DisplayCategory />
      },
      {
        path: "add-product",
        element: <AddProductForm />
      },
      {
        path: "product/:id",
        element: <ProductDisplay />
      }
    ],
    

  },
  {
        path: "/contact-us",
        element: < Contact />
  },
  
]);

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    

      <RouterProvider router={router} />
    

  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
