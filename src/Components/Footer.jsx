import React from 'react'
import { FaYoutube, FaTwitter, FaFacebook, FaInstagram } from "react-icons/fa";
import {Link} from "react-router-dom"
import logo from "../assets/logo.jpg"
import { useDispatch } from "react-redux";
import { setSelectedCategory } from "../features/products/ProductSlice";

const Footer = () => {
    const dispatch = useDispatch();
    const handleCategoryClick = (category)=>{
        dispatch(setSelectedCategory(category));
    };
    return (
        <footer className='bg-slate-900 shadow-md'>
            <div className='bg-slate-800 text-white py-8'>
                <div className='container mx-auto px-4'>
                    <div className='grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4'>
                        <div><img src={logo} className='my-4 size-13 mx-auto rounded-full' />
                            <p>We are committed to providing high-quality tech products at affordable prices, ensuring a reliable shopping experience for our customers.</p>
                            <div className='flex items-center gap-8 mt-4'>
                                <FaFacebook size={30} className='bg-white text-black rounded-md p-2' />
                                <FaYoutube size={30} className='bg-white text-black rounded-md p-2' />
                                <FaTwitter size={30} className='bg-white text-black rounded-md p-2' />
                                <FaInstagram size={30} className='bg-white text-black rounded-md p-2' />
                            </div>
                        </div>
        <div>
            <h3 className='text-xl font-semibold my-3'>Pages</h3>
            <ul>
                <li>
                    <Link to="/" >Home</Link>
                </li>
                <li>
                    <Link to="/FAQs">FAQs</Link>
                </li>
                <li>
                    <Link to="/about">About</Link>
                </li>
                <li>
                    <Link to="/Contact">Contact</Link>
                </li>
            </ul>
        </div>
        <div>
            <h3 className='text-xl font-semibold my-3'>Categories
            </h3>
            <ul>
                <li>
                    <Link to="/"onClick={()=>handleCategoryClick("Graphic Cards")}>GPUs</Link>
                </li>
                <li>
                    <Link to="/"onClick={()=>handleCategoryClick("Monitor")}>Monitors</Link>
                </li>
                <li>
                    <Link to="/"onClick={()=>handleCategoryClick("Laptops")}>Laptops</Link>
                </li>
                <li>
                    <Link to="/"onClick={()=>handleCategoryClick("Power Supply")}>Power Supply</Link>
                </li>
            </ul>
        </div>
        <div>
            <h3 className='text-xl font-semibold my-3'>Contact Info</h3>
            <p>DHA-7, 25-st, South karchi, Sindh Pakistan</p>
            <p>+92 3188658579</p>
            <p>+92 3008528411</p>
        </div>
        </div>
            </div>
            </div>
            <div className='container mx-auto text-center py-4 text-white'>
                <p>Copyright &copy; 2026RameshCodeWorld</p>
            </div>
        </footer>
    )
}

export default Footer
