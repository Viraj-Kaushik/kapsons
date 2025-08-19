
import React from 'react'
import { Link } from 'react-router-dom'

const CategoryList = [
    {
        name: "Switch Gears",
        slug: "/our-products/switch-gears"
    },
    {
        name: "PLC",
        slug: "/our-products/plc"
    },
    {
        name: "BLDC Motor",
        slug: "/our-products/bldc-motor"
    },
    {
        name: "SS Push Button ",
        slug: "/our-products/ss-push-button"
    },
    {
        name: "Solid State Relay",
        slug: "/our-products/solid-state-relay"
    },
    {
        name: "SMPS",
        slug: "/our-products/smps"
    },
    {
        name: "Limit Switch",
        slug: "/our-products/limit-switch"
    },
]


function CategoriesHeader() {
  return (
    <>
    
        <section className="w-full py-8 px-4">
        <div className="max-w-7xl mx-auto">
            
            <div className="flex flex-wrap justify-center gap-4">
            
        {
        CategoryList.map((category, index) => (
            <Link
                key={index}
                to={category.slug} // This gets just the slug part
                className="group bg-gray-200 border-gray-200 rounded-lg px-6 py-2 shadow-sm hover:shadow-md transition-shadow duration-200 hover:bg-[#3B060A]"
                >
                <span className="text-lg font-medium text-black group-hover:text-[#BCA88D] transition-colors duration-200">
                {category.name}
                </span>
            </Link>
        ))}
            </div>
        </div>
        </section>
    </>
  )
}

export default CategoriesHeader