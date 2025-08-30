import React from "react";
import { useDispatch, useSelector } from "react-redux";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import { MdDeleteForever } from "react-icons/md";
import { removeItem } from "../store/cartSlice";

const Whishlist = () => {
  let cartProducts = useSelector((state) => {
    return state.Cart;
  });
  // console.log(cartProducts);

  let dispatch = useDispatch()

  let handleDelete = (ItemId) => {
    dispatch( removeItem(ItemId) )
  }

  return (
    <div>
      {cartProducts.length !==0 ?(
        <>
       <h3 style={{marginTop: "10px",marginRight: "10px"}}>My Carts</h3>
      <section className="products">
        {cartProducts.map((product) => (
          <Card key={product.id} style={{ width: "18rem" }} className="product">
            <center>
              <Card.Img
                variant="top"
                src={product.image}
                style={{ width: "8.5rem", height: "11rem" }}
              />
            </center>
            <Card.Body style={{ height: "13rem" }}>
              <Card.Title>{product.title}</Card.Title>
              <Card.Subtitle style={{ fontSize: "bold", color: "blue" }}>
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
                  Count:{product.stock}
                </Card.Text>
              </div>
              <Card.Footer
                style={{
                  display: "flex",
                  justifyContent: "space-evenly",
                  alignItems: "center",
                }}
              >
                <Button
                  variant="danger"
                  onClick={() => handleDelete(product.id)}
                >
                  <MdDeleteForever />
                </Button>
              </Card.Footer>
            </Card.Body>
          </Card>
        ))}
      </section>
      </>
      ): 
      // <h3 style={{margin: "5px,5px"}}>My Carts</h3>
      <h1 style={{display: "flex",justifyContent: "center",marginTop: "250px"}}>Please Purchase Something</h1>}
      
    </div>
    
  );
};

export default Whishlist;
