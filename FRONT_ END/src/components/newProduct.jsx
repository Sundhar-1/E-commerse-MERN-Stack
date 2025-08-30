import React from "react";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import Grid2 from "@mui/material/Grid";
import TextField from "@mui/material/TextField";
import Button from "react-bootstrap/esm/Button";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const NewProduct = () => {
  let createStyle = {
    padding: "20px",
    margin: "20px auto",
    width: 400,
    cursor: "pointer",
  };
  
  let navigate = useNavigate()

  let [newproduct, setnewproduct] = useState({
     title: "",
      price: 100,
      discountedPrice: 90,
      description: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Nulla non magni facili blanditiis molestias soluta eveniet illum accusantium eius mollitia eligendi, ex iste doloribus magnam.",
      category: "",
      stock: 0,
      brand: "KidsTrend",
      size: [
        "3T",
        "4T",
        "5T"
      ],
      image: "https://images.pexels.com/photos/7100302/pexels-photo-7100302.jpeg",
      rating: 0
  });
  let handleChange = (e) => {
    
    let { value, name } = e.target;
    // console.log(value, name);
      setnewproduct({
        ...newproduct,
        [name]: value,
      });
  };
  console.log(newproduct);
  let handleSubmit = (e) => {
    e.preventDefault();

    fetch("http://localhost:4000/products", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newproduct),
    }).then(() => {
      alert("Data added successfully");
      navigate ("/products");
     setnewproduct({
      title: "",
      price: 100,
      discountedPrice: 90,
      description: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Nulla non magni facili blanditiis molestias soluta eveniet illum accusantium eius mollitia eligendi, ex iste doloribus magnam.",
      category: "",
      stock: 0,
      brand: "KidsTrend",
      size: [
        "3T",
        "4T",
        "5T"
      ],
      image: "https://images.pexels.com/photos/7100302/pexels-photo-7100302.jpeg",
      rating: 0
    });
    });
  };


  return (
    <Paper elevation={20} style={createStyle}>
      <Typography variant="h5" textAlign={"center"}>
        Create new Product
      </Typography>
      <Grid2
        component="form"
        style={{ display: "grid", gap: "15px" }}
        onSubmit={handleSubmit}
      >
        <TextField
          value={newproduct.title}
          id="outlined-basic"
          name="title"
          label="Tittle"
          variant="outlined"
          fullWidth
          onChange={handleChange}
        />
        <TextField
          value={newproduct.category}
          id="outlined-basic"
          name="category"
          label="Category"
          variant="outlined"
          fullWidth
          onChange={handleChange}
        />
        <Grid2 container spacing={2}>
          <Grid2 size={6}>
            <TextField
              value={newproduct.rating}
              id="outlined-basic"
              name="rating"
              type="number"
              label="Rate"
              variant="outlined"
              onChange={handleChange}
            />
          </Grid2>
          <Grid2 size={6}>
            <TextField
              value={newproduct.stock}
              id="outlined-basic"
              name="stock"
              type="number"
              label="count"
              variant="outlined"
              onChange={handleChange}
              fullWidth
            />
          </Grid2>
        </Grid2>
        <Button varient="secondary" type="submit">
          Add
        </Button>
      </Grid2>
    </Paper>
  );
};

export default NewProduct;
