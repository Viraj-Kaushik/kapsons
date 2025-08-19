import React from 'react'
import { Link } from 'react-router-dom'

function PostCard( { id, name, imageLink, category, description, phase, voltage, ampere, brand, minOrder, additionalInfo } ) {

  const createSlug = (name) => {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9 -]/g, '')  // Remove special characters
    .replace(/\s+/g, '-')         // Replace spaces with hyphens
    .trim();
  };

  const slug = createSlug(name);

  return (
    
    <Link 
    to={`/product/${id}`}
    >

        <div className='w-full border-4 rounded-xl p-4 '>

            {/* image of the post */}

            <div className='w-full justify-center mb-4'>

                <img src= {imageLink}  alt='Product image '
                 className='rounded-xl' />

            </div>

            <h2
            className='text-xl font-bold'
            > {name} </h2>

            <h5>{description}</h5>

        </div>

    </Link>
    
  )

}

export default PostCard