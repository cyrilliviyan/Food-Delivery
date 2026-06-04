import React, { useContext } from "react";
import { assets } from "../../assets/assets"; // Corrected import statement
import "./FoodItem.css";
import { StoreContext } from "../../context/StoreContext";

function FoodItem({ id, name, description, price, image }) {
  const { cartItem, addToCart, removeFromCart } = useContext(StoreContext);

  return (
    <div className="food-item">
      <div className="food-item-img-container">
        <img src={image} alt="" className="food-item-image" />


           {/* {!itemCount ?<img src={assets.add_icon_white} className='add' onClick={()=>setItemCount(prev=>prev+1)} alt=""/>
            :<div className='food-item-counter'> 
            
              <img src={assets.remove_icon_red} onClick={()=>setItemCount(prev=>prev-1)} alt="" />
              <p>{itemCount}</p>
              <img src={assets.add_icon_green} alt="" onClick={()=>setItemCount(prev=>prev+1)} />
            
            </div>
              
            } */}

        {!cartItem[id] ? (
          <img
            src={assets.add_icon_white}
            className="add"
            onClick={() => addToCart(id)}
            alt=""
          />
        ) : (
          <div className="food-item-counter">
            <img
              src={assets.remove_icon_red}
              onClick={() => removeFromCart(id)}
              alt=""
            />
            <p>{cartItem[id]}</p>
            <img
              src={assets.add_icon_green}
              alt=""
              onClick={() => addToCart(id)}
            />
          </div>
        )}
      </div>
      <div className="food-item-info">
        <div className="food-item-name-rating">
          <p>{name}</p>
          <img src={assets.rating_starts} alt="" />
        </div>
        <p className="food-item-desc">{description}</p>
        <p className="food-item-price">${price}</p>
      </div>
    </div>
  );
}

export default FoodItem;
