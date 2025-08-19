import { createContext, useContext, useState } from "react";
import {useNavigate} from "react-router-dom";
import httpStatus from "http-status";
import axios from "axios";

import server from "../environment.js"


export const AddProductContext = createContext({});

const client = axios.create({
    baseURL: `${server}`

})

export const AddProductProvider = ( {children} ) => {

    const navigate = useNavigate();


    const[productData, setProductData] = useState(null);

    // fetch products data
    const[allProducts, setAllProducts] = useState([]);
    

    // add product

    const addProduct = async (name, imageLink, category, description, phase, voltage, ampere, brand, minOrder, additionalInfo) => {


        try {
            let request = await client.post( "/add-product", {
            name: name, 
            imageLink: imageLink, 
            category: category, 
            description: description,
            phase: phase, 
            voltage:voltage, 
            ampere: ampere, 
            brand: brand, 
            minOrder: minOrder, 
            additionalInfo: additionalInfo,
            } )

            // console.log("sent request::" , request)            

            if(request.status === httpStatus.CREATED){
                return request.data.message || request.data;
            }
            else {
                // If status is not CREATED, throw an error
                throw new Error(`Unexpected status: ${request.status}`);
            }

        }
        catch(err){
            throw err;
        }

    }


    // get all products

    const getAllProducts = async () => {

        try{

            let response = await client.get("/our-products");

            if(response.status === httpStatus.OK){
                setAllProducts(response.data.products);
            }

        }
        catch(e){
            console.log(e);
        }

    }

    const getProductById = async (id) => {

        console.log("got the context")

        try{

            console.log("id is : ", id )

            const response1 = await client.get(`/product/${id}`);

            if(response1.status === httpStatus.OK){

                console.log("This is :: ",response1)

                return response1.data.product;

            }

        }
        catch(e){
            console.log(e);
        } 

    }



    const data = {
        productData, setProductData, addProduct, getAllProducts, allProducts, setAllProducts, getProductById
    }

    return(

        <AddProductContext.Provider value={data} >
            {children}
        </AddProductContext.Provider>

    )

}