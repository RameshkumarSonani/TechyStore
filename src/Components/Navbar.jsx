import React, { useState } from 'react'
import { User,ShoppingCart} from 'lucide-react'
import { Link } from 'react-router-dom'
import logo from '../assets/logo.svg'
import { useDispatch, useSelector } from 'react-redux'
import { setSearchTerm } from '../features/products/ProductSlice'


const Navbar = () => {
  const [isopen,SetIsopen]=useState(false);
  const dispatch = useDispatch();
  const searchTerm = useSelector((state)=>state.product.searchTerm);
  
  //cart logic
  const cartItems= useSelector((state)=>state.cart.items);
  const itemCount = cartItems.reduce((total, item)=> total + item.quantity, 0);

  const handleUser=()=>{
    SetIsopen(!isopen);
  }
  return (
    <header className='bg-white shadow-md'>
      <>
      <div className='py-4 shadow-md'>
        <ul className='container mx-auto flex flex-wrap justify-between md:flex-row px-4 md:px-2 items-center'>
          <div className='flex gap-4'>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/about">About</Link>
            </li>
            <li>
              <Link to="/FAQs">FAQs</Link>
            </li>
            <li>
              <Link to="/Contact">Contact</Link>
            </li>
          </div>
          <div className={`${isopen ? "flex flex-col absolute right-1 md:right-1 top-12 z-10 bg-zinc-200 p-4 gap-4" :"hidden"}`}>
            <li>
              <Link to="/login">Login</Link>
            </li>
            <li>
              <Link to="/signup">SignUp</Link>
            </li>
          </div>
          <User size={30} className='bg-gray-200 cursor-pointer rounded text-black p-2' onClick={handleUser}/>
        </ul>
      </div>
      <nav className='flex justify-between items-center container mx-auto md:py-6 py-6 px-2'>
        <div className=' flex items-center'>
          <Link to="/">
          <img src={logo} alt="" className='bg-gray-300 rounded size-18 '/>
          </Link>
        </div>
        <form className='w-1/2 sm:block hidden'>
            <input type="text" placeholder='Search the product' className='bg-zinc-100 rounded-md border border-zinc-200 focus:outline-none py-3 px-3 w-full' 
            value={searchTerm}
            onChange={(e)=>dispatch(setSearchTerm(e.target.value))}
            />
        </form>
      <div className='relative'>
        <Link to={"/cart"}>
        <ShoppingCart size={50} className='bg-gray-100 py-3 px-2 rounded-full'/>
        {itemCount> 0 &&(
          <span className='absolute -top-2 -right-1 bg-blue-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center'>{itemCount}</span>
        )}
        </Link>
      </div>
      </nav>
      </>
    </header>
  )
}

export default Navbar
