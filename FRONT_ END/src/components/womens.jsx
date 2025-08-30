import React from 'react'
import useFetch from './cutom-hook/useFetch';
import ScaleLoader from "react-spinners/ScaleLoader";
import { useDispatch, useSelector } from "react-redux";
import { addItem } from "../store/cartSlice.js";
import { useNavigate } from 'react-router-dom';
import Swal from "sweetalert2";

const womens = () => {
  let navigate = useNavigate();
  let { products, error, Isloading, setproducts } = useFetch(
    "http://localhost:4000/products"
  );



  let dispatch = useDispatch();
  let cartState = useSelector((state) => state.Cart);

  let addItemToCart = (product) => {
    // ✅ FIX: use `_id`
    let checkProduct = cartState.some(
      (cartProduct) => cartProduct._id === product._id
    );

    if (!checkProduct) {
      dispatch(addItem(product));
      Swal.fire({
        title: "Success",
        text: "Product added successfully.",
        icon: "success",
      });
    } else {
      Swal.fire({
        title: "Oops!",
        text: "Product already added.",
        icon: "error",
        footer: "<p>Add some other product</p>",
      });
    }
  };


  if (Isloading) {
    return (
      <>
        <h3 style={{ textAlign: "center" }}>Loading...</h3>
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            height: "40vh",
          }}
        >
          <ScaleLoader
            barCount={6}
            color="#0400ffff"
            height={45}
            radius={5}
            width={8}
          />
        </div>
      </>
    );
  }
  return (
    <div>
        <h4 style={{textAlign: "center"}}>Womens</h4>
        <section className='womens_section'>
            {
                products.filter(product=>product.category==="women").map(product=>(
                    <div className='womens_collection' key={product.id}>
                        <h3>{product.name}</h3>
                        <img src={product.image} alt={product.name} />
                        <h2>{product.title}</h2>
                        <p>Price: ${product.price}</p>
                        <button onClick={() => addItemToCart(product)}>Add to Cart</button>
                    </div>
                ))
            }
        </section>
    </div>
  )
}

export default womens;