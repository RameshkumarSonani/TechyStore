import React from 'react'
import { Link } from 'react-router-dom'

const ProductCard = ({product}) => {
  return (
    <Link to={`/product/${product.id}`}>
        <div className='bg-gray-100 shadow-lg rounded-md cursor-pointer h-full'>
            <img src={product.image} className='mx-auto pt-1' />
          <div className='bg-gray-100 p-4'>
            <h2 className='text-lg font-semibold my-4'>{product.title.substring(0,8)+"..."}</h2>
            <p className='text-sm text-zinc-700 border-b-2 pb-2'>{product.description.substring(0,18)+"..."}</p>
            <div className='flex justify-between mt-4 items-center'>
              <p>${product.price}</p>
              <p>View Details</p>
            </div>
          </div>
        </div>
    </Link>
  )
}

export default ProductCard
