import { Product } from "../models/product.model.js";
import httpStatus from "http-status"


const addProduct = async (req, res) => {

    const{ name, imageLink, category, description, phase, voltage, ampere, brand, minOrder, additionalInfo } = req.body;


    try{

        const newProduct = new Product( {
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

        await newProduct.save();

        return res.status(httpStatus.CREATED).json({ message: "Added product in DB" })

    }
    catch(e){
        console.log(e);
    }

}

    const getAllProducts =  async (req, res) => {
    
      try{
    
        const products = await Product.find();
    
        console.log("products fetched successfully : ", products);

        res.status(httpStatus.OK).json({
            message: "Products fetched successfully",
            products: products
        })

    
      }
      catch(e){
        res.status(httpStatus.INTERNAL_SERVER_ERROR).json({
        message: "Failed to fetch products",
        error: error.message
        }); 
      }
    
    }


    // getProduct using id


    const getProductById = async (req, res) => {

      try{

        const {id} = req.params;
        console.log("I got id: ", id)
        const product = await Product.findById(id);

        if(!product){
          // console.log("error here")
          res.status(httpStatus.NOT_FOUND).json({message: "Product not found"});
          return;
        }
        
        console.log(product)
        
        res.status(httpStatus.OK).json( {
          message: "Found the product",
          product: product
        } )

        

      }
      catch(e) {
        console.log(e)
      }

    }

export {addProduct, getAllProducts, getProductById};