import React, { useContext, useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { AddProductContext } from '../context/AddProductContext';

const ProductDisplay = () => {

  const defaultProduct = {
    _id: "688dd39de321c4e10f8b2d49",
    name: "Crouzet BLDC Motor with gear",
    imageLink: "https://5.imimg.com/data5/SELLER/Default/2024/5/419983216/EH/CC/GI/1801444/crouzet-bldc-motor-with-gear-250x250.jpg",
    category: "bldc-motor",
    description: "used with cars and bikes",
    phase: "3-phase",
    voltage: "220V",
    ampere: "10A",
    brand: "tata",
    minOrder: "3",
    additionalInfo: "NBDJshv",
    __v: 0,
  };


  const {id} = useParams();

  const {getProductById} = useContext(AddProductContext);

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);


  useEffect( () => {


    const fetchProduct = async () => {

        try{

            const productData1 = await getProductById(id);

            setProduct(productData1);

        }
        catch(e){
            console.log(e);
        } 
        finally{
            setLoading(false);
        }

    }

    fetchProduct();


  }, [id] );

  console.log(product)

  const productData = product || defaultProduct ;




// loading state
  if (loading) {
    return( 
    
    <div className="max-w-4xl mx-auto p-6">
      <div className="bg-white rounded-xl shadow-lg overflow-hidden animate-pulse">
        <div className="grid md:grid-cols-2 gap-6">
          {/* Product Image Skeleton */}
          <div className="p-6">
            <div className="w-full h-80 bg-gray-200 rounded-lg"></div>
          </div>

          {/* Product Information Skeleton */}
          <div className="p-6 space-y-6">
            {/* Title and Brand */}
            <div>
              <div className="h-8 bg-gray-200 rounded-md mb-2 w-3/4"></div>
              <div className="h-6 bg-gray-200 rounded-full w-20"></div>
            </div>

            {/* Description */}
            <div>
              <div className="h-6 bg-gray-200 rounded-md mb-3 w-32"></div>
              <div className="space-y-2">
                <div className="h-4 bg-gray-200 rounded w-full"></div>
                <div className="h-4 bg-gray-200 rounded w-5/6"></div>
              </div>
            </div>

            <hr className="border-gray-200" />

            {/* Technical Specifications */}
            <div>
              <div className="h-6 bg-gray-200 rounded-md mb-3 w-48"></div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <div className="h-4 bg-gray-200 rounded w-12"></div>
                  <div className="h-4 bg-gray-200 rounded w-16"></div>
                </div>
                <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <div className="h-4 bg-gray-200 rounded w-14"></div>
                  <div className="h-4 bg-gray-200 rounded w-12"></div>
                </div>
                <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <div className="h-4 bg-gray-200 rounded w-16"></div>
                  <div className="h-4 bg-gray-200 rounded w-8"></div>
                </div>
                <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <div className="h-4 bg-gray-200 rounded w-20"></div>
                  <div className="h-4 bg-gray-200 rounded w-14"></div>
                </div>
              </div>
            </div>

            <hr className="border-gray-200" />

            {/* Additional Information */}
            <div>
              <div className="h-6 bg-gray-200 rounded-md mb-3 w-44"></div>
              <div className="space-y-2">
                <div className="h-4 bg-gray-200 rounded w-full"></div>
                <div className="h-4 bg-gray-200 rounded w-full"></div>
                <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                <div className="h-4 bg-gray-200 rounded w-5/6"></div>
              </div>
            </div>

            {/* Product ID */}
            <div className="pt-4 border-t border-gray-200">
              <div className="h-4 bg-gray-200 rounded w-64"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
    
    );
  }
  if (!product) return <div>Product not found</div>;





  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="grid md:grid-cols-2 gap-6">
          {/* Product Image */}
          <div className="p-6">
            <img
              src={productData.imageLink}
              alt={productData.name}
              className="w-full h-auto object-cover rounded-lg"
            />
          </div>

          {/* Product Information */}
          <div className="p-6 space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{productData.name}</h1>
              <span className="inline-block bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm font-semibold uppercase">
                {productData.brand}
              </span>
            </div>

            {/* Description */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Description</h3>
              <p className="text-gray-600 leading-relaxed">{productData.description}</p>
            </div>

            <hr className="border-gray-200" />

            {/* Technical Specifications */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Technical Specifications</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <span className="font-medium text-gray-700">Phase:</span>
                  <span className="text-gray-600">{productData.phase}</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <span className="font-medium text-gray-700">Voltage:</span>
                  <span className="text-gray-600">{productData.voltage}</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <span className="font-medium text-gray-700">Current:</span>
                  <span className="text-gray-600">{productData.ampere}</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <span className="font-medium text-gray-700">Min Order:</span>
                  <span className="text-gray-600">{productData.minOrder} units</span>
                </div>
              </div>
            </div>

            <hr className="border-gray-200" />

            {/* Additional Information */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Additional Information</h3>
              <p className="text-gray-600 leading-relaxed text-justify">{productData.additionalInfo}</p>
            </div>

            {/* Product ID */}
            <div className="pt-4 border-t border-gray-200">
              <p className="text-sm text-gray-500">
                Product ID: <code className="bg-gray-100 px-2 py-1 rounded text-xs font-mono">{productData._id}</code>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDisplay;