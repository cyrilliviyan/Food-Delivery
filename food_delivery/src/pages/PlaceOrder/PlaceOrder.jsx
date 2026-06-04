import React from 'react'
import './PlaceOrder.css';
import { useContext } from 'react';
import { StoreContext } from '../../context/StoreContext';
function PlaceOrder() {
  const {getTotalCartAmount} = useContext(StoreContext)
  return (
    <form action="" className='place-order'>
      <div className="place-order-left">
        <p className="title">Delivery Information</p>
        <div className="multi-fields">
          <input type="text"  placeholder='First Name' />
          <input type="text" placeholder='Last 
          Name' />
        </div>
        <input type="text" placeholder='Email address'/>
        <input type="text" placeholder='street'/>
        <div className="multi-fields">
          <input type="text"  placeholder='city' />
          <input type="text" placeholder='state ' />
        </div>
        <div className="multi-fields">
          <input type="text"  placeholder='zipcode' />
          <input type="text" placeholder='Country ' />
        </div>
        <input type="text" placeholder='Phone' />
        
        
          
      </div>
      <div className="place-order-right">

      <div className="cart-total">
          <h2>Cart Totals</h2>
          <div>
            <div className="cart-total-details">
               <p>Subtotal</p>
               <p>Rs.{getTotalCartAmount()}</p>
             
            </div>
            <hr />
            <div className="cart-total-details">
              <p>Delivery fee</p>
              <p>Rs.{getTotalCartAmount()===0?0:2}</p>
            </div>
            <hr />
            <div className="cart-total-details">
              <b>Total</b>
              <b>{getTotalCartAmount()===0?0:getTotalCartAmount() + 2}</b>
            </div>
          </div>
          <button onClick={()=>navigate('/order')}>PROCEED TO PAYMENT</button>

        </div>




      </div>
    </form>
  )
}

export default PlaceOrder
