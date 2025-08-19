import React, { useContext, useState, useEffect } from 'react'

import Container from './Container.jsx'
import Logo from './Logo.jsx'

import { Link, useLocation } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext.jsx'

function Header() {

  const { userData } = useContext(AuthContext);
  const [admin, setAdmin] = useState(false);

  useEffect(() => {
    if(userData ){
      const admin = process.env.REACT_APP_ADMIN_MAIL;

      if(userData.email === admin ){
        setAdmin(true);
      }
      
    } else {
      setAdmin(false);
    }
  }, [userData]);
  

  const authStatus = true; // replace
  const navigate = useNavigate();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen)
  }

  const navItems = [
    {
      name : "Home",
      slug : "/",
      active : true,
    },
    // {
    //   name : "Login",
    //   slug : "/login",
    //   // active : !authStatus,
    // },
     
  {
      name: "Our Products",
      slug: "/our-products",
      active: true,
  },
  {
      name: "Contact Us",
      slug: "/contact-us",
      active: true,
  },
  {
      name: "Signup",
      slug: "/signup",
      active: true,
  },
  {
    name: "Add Product",
    slug: "/add-product",
    active: admin,
  }
  

  ]

  return (
    
    <header className='py-3 pt-5 shadow bg-[#3B060A] px-4'>

      <Container>

        {/* navbar */}

        <nav className='flex items-center justify-between'>

        {/* logo */}

          <div className='mr-0 sm:mr-4 mb-4 sm:mb-0'>

            <Link to = '/'>
              <Logo width='70px' className='w-16 sm:w-20 lg:w-24 h-16 sm:h-20 lg:h-24' />
            </Link>

          </div>

        {/* unordered list for nav items */}

          <ul className='hidden md:flex ml-auto flex-wrap justify-center sm:justify-end gap-2 sm:gap-0'>

            { navItems.map( (item) => 

              item.active ? (              // used () instead of {} to avoid return statement
              
                  
                <li key={item.name}>

                  <button
                  
                  onClick={ () => navigate(item.slug)}
                  className={`inline-block px-3 sm:px-6 py-2 text-sm sm:text-base duration-200 rounded-full ${ 
                  location.pathname === item.slug? 'bg-[#EAC8A6] text-[#3B060A]'
                  : 'text-[#F1F0E4]  hover:text-[#BCA88D]'
                  }`}
                  >

                    {item.name}

                  </button>

                </li>
                
              ) 

              : null

            ) }

            

          </ul>


          {/* Mobile Menu Button */}

          <button
            onClick={toggleMobileMenu}
            className='md:hidden text-[#EAC8A6] focus:outline-none'
            aria-label="Toggle navigation menu"
          >
            <svg
              className='w-6 h-6'
              fill='none'
              strokeLinecap='round'
              strokeLinejoin='round'
              strokeWidth='2'
              viewBox='0 0 24 24'
              stroke='currentColor'
            >
              {isMobileMenuOpen ? (
                <path d='M6 18L18 6M6 6l12 12' />
              ) : (
                <path d='M4 6h16M4 12h16M4 18h16' />
              )}
            </svg>
          </button>

            
        </nav>

        {/* Mobile Navigation Menu */}
        {isMobileMenuOpen && (
          <div className='md:hidden mt-4 pb-4'>
            <ul className='flex flex-col space-y-2'>
              {navItems.map((item) =>
                item.active ? (
                  <li key={item.name}>
                    <button
                      onClick={() => {
                        navigate(item.slug)
                        setIsMobileMenuOpen(false)
                      }}
                      className={`w-full text-left px-4 py-2 text-sm duration-200 rounded-full ${
                        location.pathname === item.slug
                          ?'bg-[#EAC8A6] text-[#3B060A]'
                  : 'text-[#F1F0E4]  hover:text-[#BCA88D]'
                      }`}
                    >
                      {item.name}
                    </button>
                  </li>
                ) : null
              )}

              
            </ul>
          </div>
        )}

      </Container>

    </header>
    
  )
}

export default Header;