import { Minus, Plus, Trash } from 'lucide-react';
import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom';
import {removeFromCart, updateQuantity} from '../features/cart/cartSlice'

const CartPage = () => {

  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  if (cartItems.length === 0) {
    return (
      <div className='container mx-auto px-4 py-8'>
        <div className='text-center'>
          <h3>Your Cart Is Empty</h3>
          <p className='text-gray-600 mb-4'> Add Some Products To Your Cart</p>
          <Link to="/" className='inline-block bg-zinc-200 px-6 py-2 rounded-lg hover:bg-zinc-300'>Continue Shopping</Link>
        </div>
      </div>
    )
  }
  return (
    <div className='container mx-auto px-4 py-8'>
      <h2 className='text-2xl font-bold mb-8'>Shopping Cart</h2>
      <div className='grid grid-cols-1 lg:grid-cols-2 gap-8'>
        <div className='lg:cols-span-2 shadow-md py-4 rounded-md'>

          {cartItems.map((item)=>(<div
          key={item.id} className='flex items-center gap-4 py-4 border-b'>
            <Link to={`/product/${item.id}`}>
              <img src={item.image} alt={item.title} className='w-24 h-24 object-cover rounded' />
            </Link>
            <div className='flex-1'>
              <Link to={`/product/${item.id}`} className='font-smibold hover:text-blue-700'>
              {item.title}
            </Link>
            <p className='text-gray-700'>PKR {item.price}</p>
            <div className='flex items-center gap-2 mt-2'>
              <button className='p-1 rounded-full hover:bg-gray-100'
              onClick={()=>dispatch(updateQuantity({id: item.id, quantity: Math.max(0, item.quantity -1)}))}>
                <Minus size={14}/>
              </button>
              <span>{item.quantity}</span>
              <button className='p-1 rounded-full hover:bg-gray-100' onClick={()=> 
                dispatch(updateQuantity({id: item.id, quantity:item.quantity+1}))
              }>
                <Plus size={14} />
              </button>
              <div className='ml- text-red-500 hover:text-red-700 cursor-pointer'
              onClick={()=>dispatch(removeFromCart(item.id))}>
                  <Trash size={20}/>
              </div>
            </div>
          </div>
            <div className='text-right'>
              <p className='font-bold'>
                PKR {(item.price * item.quantity).toFixed(2)}
              </p>
            </div>
        </div>))}

        </div>
        <div className='lg:cols-span-1'>
          <div className=' shadow-md py-6 rounded-md'>
            <h3 className='text-xl font-bold mb-4'>Order Summary</h3>
            <div className='space-y-2 mb-4'>
              <div className='flex justify-between'>
                <span>Sub Total</span>
                <span>PKR {total.toFixed(2)}</span>
              </div>
              <div className='flex justify-between'>
                <span>Shipping</span>
                <span>Free</span>
              </div>
              <div className='border-t pt-2 font-bold'>
                <div className='flex justify-between'>
                  <span>Total</span>
                  <span>PKR {total.toFixed(2)}</span>
                </div>
              </div>
            </div>
            <button className='w-full bg-zinc-200 px-6 rounded-lg hover:bg-zinc-300 py-3'>Proceed To Checkout </button>
          </div>
        </div>


      </div>
    </div>
  )
}

export default CartPage
