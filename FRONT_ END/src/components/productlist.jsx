import { useEffect, useState } from "react";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import ScaleLoader from "react-spinners/ScaleLoader";
import useFetch from "./cutom-hook/useFetch";
import { MdAddShoppingCart, MdEdit, MdDeleteForever } from "react-icons/md";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { addItem } from "../store/cartSlice.js";

const ProductList = () => {
  let navigate = useNavigate();
  let { products, error, Isloading, setproducts } = useFetch(
    "http://localhost:4000/products"
  );

  
  let handleDelete = (id) => {
    axios
      .delete(`http://localhost:4000/products/${id}`)
      .then(() => {
        Swal.fire({
          title: "Deleted!",
          text: "Product has been deleted.",
          icon: "success",
        });

        // remove from state
        let newProductList = products.filter((product) => product._id !== id);
        setproducts(newProductList);
      })
      .catch((err) => {
        Swal.fire("Error!", "Could not delete product.", "error");
        console.error(err);
      });
  };

  let dispatch = useDispatch();
  let cartState = useSelector((state) => state.Cart);

  let addItemToCart = (product) => {
    //  use `_id`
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
      <h1>Product List</h1>
      <section className="products">
        {products.map((product) => (
          <Card key={product._id} style={{ width: "18rem" }} className="product">
            <center>
              <Card.Img
                variant="top"
                src={product.image}
                style={{ width: "8.5rem", height: "11rem" }}
              />
            </center>
            <Card.Body style={{ height: "13rem" }}>
              <Card.Title>{product.title}</Card.Title>
              <Card.Subtitle style={{ fontWeight: "bold", color: "blue" }}>
                {product.category}
              </Card.Subtitle>
              <div style={{ display: "flex", justifyContent: "space-around" }}>
                <Card.Text style={{ color: "green" }}>
                  Price: ${product.price}
                </Card.Text>
                <Card.Text style={{ color: "Darkyellow" }}>
                  ⭐{product.rating}
                </Card.Text>
                <Card.Text style={{ color: "Darkyellow" }}>
                  Count: {product.stock}
                </Card.Text>
              </div>
              <Card.Footer
                style={{
                  display: "flex",
                  justifyContent: "space-evenly",
                  alignItems: "center",
                }}
              >
                <Button variant="primary" onClick={() => addItemToCart(product)}>
                  <MdAddShoppingCart />
                </Button>
                <Button
                  variant="secondary"
                  onClick={() => {
                    navigate(`/updateproduct/${product._id}`);
                  }}
                >
                  <MdEdit />
                </Button>
                <Button
                  variant="danger"
                  onClick={() => handleDelete(product._id)} // ✅ FIXED
                >
                  <MdDeleteForever />
                </Button>
              </Card.Footer>
            </Card.Body>
          </Card>
        ))}
      </section>
      {error && <p style={{ color: "red", fontWeight: "bold" }}>{error}</p>}
    </div>
  );
};

export default ProductList;
