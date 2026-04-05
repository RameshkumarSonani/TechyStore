import { ShoppingCart } from 'lucide-react'
import React from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { Link, useParams } from 'react-router-dom'
import {addToCart} from "../features/cart/cartSlice";


const ProductDetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch();

  const product = useSelector((state) =>
  state.product.items.find((p) => p.id === parseInt(id))); 

  if (!product) {
    return (
    <div className='container mx-auto px-4 py-8'>
      <div className='text-center'>
        <h2 className='text-2xl font-bold mb-4'>Product Not Found</h2>
        <Link to="/" className='text-blue-600 hover:text-blue-800'>
          Return To Home</Link>
      </div>
    </div>
    )
  }
  

  return (
    <div className='container mx-auto px-4 py-8'>
      <div>
        <Link to="/" className='mb-8 inline-block'>Back To Products</Link>
        <div className='grid grid-cols-1 md:grid-cols-2 gap-8 items-center'>
          <div className='shadow-md p-4 rounded w-[600px]'>
            <img src={product.image.replace("./", "/")} alt={product.title} />
          </div>
          <div>
            <h1 className='text-2xl font-bold mb-4'>{product.title}</h1>
            <p className='text-gray-700 mb-6'>{product.description} </p>
            <div className='mb-6'>
              <span className='text-2xl font-bold'>{product.price} PKR</span>
            </div>
            <div className='mb-6'>
              <h2 className='font-semibold mb-2'>Category</h2>
              <span className='inline-block bg-gray-200 rounded-full px-3 py-1 text-sm'>{product.category}</span>
            </div>
            <button className="w-full md:w-auto bg-zinc-200 px-8 py-3 rounded-md flex items-center justify-center gap-2 hover:bg-zinc-300" onClick={()=> dispatch(addToCart(product))}>
              <ShoppingCart size={20} />
              Add To Cart
            </button>
          </div>

        </div>

      </div>

    </div>
  )
}

export default ProductDetails
