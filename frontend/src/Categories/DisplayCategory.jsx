import React,{useState, useEffect, useContext} from 'react'

import { Container, PostCard, Header } from '../components/index.js'

import CategoriesHeader from '../Categories/Categories-header.jsx';

import { AddProductContext } from '../context/AddProductContext.jsx';
import { useParams } from 'react-router-dom';
import { Link } from 'react-router-dom';


function DisplayCategory() {

  const [loading, setLoading] = useState(false)    // make changes

  const {category} = useParams();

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

  const CategoryProducts = allProducts.filter( product => product.category === category ) 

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
    if (!CategoryProducts || CategoryProducts.length === 0) {
      return (
              <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center">
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">Category Not Found</h2>
                  <p className="text-gray-600 mb-6">The category you're looking for doesn't exist.</p>
                  <Link
                    to="/our-products"
                    className="bg-[#3B060A] text-[#BCA88D] px-6 py-2 rounded-lg hover:bg-opacity-90 transition-colors"
                  >
                    Back to Products
                  </Link>
                </div>
              </div>
      );
  }

  // console.log(posts.documents);


  return (


    <div className='w-full py-8 pb-12'>

       <CategoriesHeader />

      <Container>

        <div className='flex flex-wrap min-h-screen'>



          { CategoryProducts.map( (product) => (

            

            <div key={product._id} className='p-2 w-full sm:w-1/2 lg:w-1/3 xl:w-1/4' >
              <PostCard  id = {product._id} {...product } />
            </div>

            

          ) ) }

        </div>

      </Container>
      
    </div>

  )
}

export default DisplayCategory;