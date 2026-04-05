import React from 'react'
import ProductCard from './ProductCard'
import { useSelector } from 'react-redux'



const ProductGrid = () => {

  const products = useSelector((state)=>state.product.filteredItems);
  return (
    
    <div className='grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-14 my-20'> 
        {products.map((product)=>{
            return <ProductCard key={product.id} product={product}/>
        })}
    </div>
    
  )
}

export default ProductGrid


