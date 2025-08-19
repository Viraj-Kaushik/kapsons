import React,{useState, useEffect, useContext} from 'react'

import { Container, PostCard, Header } from '../components/index.js'

import CategoriesHeader from '../Categories/Categories-header.jsx';

import { AddProductContext } from '../context/AddProductContext.jsx';


// substitution of DB
const productList = [
  {
    id: 1,
    title: "3 Phase SSR",
    imageUrl: "https://5.imimg.com/data5/SELLER/Default/2024/5/420056124/QJ/JV/LQ/1801444/crydom-ssr-3-phase-250x250.jpg"
  },
  {
    id: 2,
    title: "BLDC Motor",
    imageUrl: "https://5.imimg.com/data5/SELLER/Default/2024/5/419983216/EH/CC/GI/1801444/crouzet-bldc-motor-with-gear-250x250.jpg"
  },
  {
    id: 3,
    title: "Distribution Board",
    imageUrl: "https://5.imimg.com/data5/VJ/FR/MY-1801444/vtpn-250x250.jpg"
  },
  {
    id: 4,
    title: "SS Push Button ",
    imageUrl: "https://5.imimg.com/data5/SELLER/Default/2024/5/419994990/WM/UB/DZ/1801444/stainless-steel-metallic-push-button-250x250.jpg"
  },
  {
    id: 5,
    title: "Gaming Console",
    imageUrl: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=400&h=300&fit=crop"
  },
  {
    id: 6,
    title: "Digital Camera",
    imageUrl: "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=400&h=300&fit=crop"
  },
  {
    id: 7,
    title: "Bluetooth Speaker",
    imageUrl: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=300&fit=crop"
  },
  {
    id: 8,
    title: "4K Monitor",
    imageUrl: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400&h=300&fit=crop"
  },
  {
    id: 9,
    title: "Mechanical Keyboard",
    imageUrl: "https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=400&h=300&fit=crop"
  },
  {
    id: 10,
    title: "Drone",
    imageUrl: "https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=400&h=300&fit=crop"
  },
  {
    id: 11,
    title: "VR Headset",
    imageUrl: "https://images.unsplash.com/photo-1561154464-82e9adf32764?w=400&h=300&fit=crop"
  },
  {
    id: 12,
    title: "Tablet",
    imageUrl: "https://images.unsplash.com/photo-1561154464-82e9adf32764?w=400&h=300&fit=crop"
  },
  {
    id: 13,
    title: "Portable SSD",
    imageUrl: "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=400&h=300&fit=crop"
  },
  {
    id: 14,
    title: "Smart Home Hub",
    imageUrl: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop"
  },
  {
    id: 15,
    title: "Fitness Tracker",
    imageUrl: "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=400&h=300&fit=crop"
  }
];





// productList = products

function AllProducts() {

  const[products, setProducts] = useState(productList)
  const [loading, setLoading] = useState(false)    // make changes

  const {allProducts, getAllProducts} = useContext(AddProductContext);

    useEffect(() => {

    const fetchData = async () => {
      try {

        setLoading(true);
        await getAllProducts(); 

      } 
      catch (error) {
        console.error("Error fetching products:", error);
      }
      finally {
        setLoading(false);
      }
    };

    fetchData();

  }, []);


  // handling the loading state as same as home page

  if(loading === true){
  
      return (
        
        <div className="w-full py-8 mt-4 text-center">

          <Container>
            
            <div className="flex flex-col justify-center items-center min-h-64">
              <div className="flex space-x-2 mb-4">
                {[0, 1, 2].map((index) => (
                  <div 
                    key={index}
                    className="w-4 h-4 rounded-full bg-[#06202B] animate-bounce" 
                    style={{ 
                      animationDelay: `${index * 0.15}s`,
                      animationDuration: "0.8s"
                    }}
                  />
                ))}
              </div>
              <div className="text-xl font-medium text-gray-700">
                Loading amazing products for you...
              </div>
            </div>
            
            {/* Skeleton Postcards */}
  
            <div className="flex flex-wrap mt-8">

              {[1, 2, 3, 4, 5, 6].map((item) => (

                <div key={item} className="p-2 w-full sm:w-1/2 md:w-1/3 lg:w-1/4">
                  
                  <div className="bg-white rounded-lg shadow-md overflow-hidden">
                    <div className="animate-pulse">
                      <div className="h-48 bg-gray-300"></div>
                      <div className="p-4">
                        <div className="h-6 bg-gray-300 rounded w-3/4 mb-4"></div>
                        <div className="h-4 bg-gray-300 rounded mb-2"></div>
                        <div className="h-4 bg-gray-300 rounded w-5/6"></div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}

            </div>
  
          </Container>
        </div>
      )
  
    }


    // if no products found
    if (!allProducts || allProducts.length === 0) {
      return (
        <div className="w-full py-8 pb-12">
          <CategoriesHeader />
          <Container>
            <div className="flex flex-col justify-center items-center min-h-64">
              <div className="text-xl font-medium text-gray-700 mb-4">
                No products found
              </div>
              <p className="text-gray-500">
                Currently no products in database
              </p>
            </div>
          </Container>
        </div>
      );
  }

  // console.log(posts.documents);

  return (


    <div className='w-full py-8 pb-12'>

       <CategoriesHeader />

      <Container>

        <div className='flex flex-wrap min-h-screen'>



          { allProducts.map( (product) => (

            <div key={product._id} className='p-2 w-full sm:w-1/2 lg:w-1/3 xl:w-1/4' >
              <PostCard  id = {product._id} {...product } />
            </div>

          ) ) }

        </div>

      </Container>
      
    </div>

  )
}

export default AllProducts;