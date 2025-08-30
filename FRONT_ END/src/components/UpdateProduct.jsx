import React, { use, useEffect } from "react";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import Grid2 from "@mui/material/Grid";
import TextField from "@mui/material/TextField";
import Button from "react-bootstrap/esm/Button";
import { useState } from "react";
import { Navigate, useNavigate, useParams } from "react-router-dom";
import axios from "axios";

const UpdateProduct = () => {
  let createStyle = {
    padding: "20px",
    margin: "20px auto",
    width: 400,
    cursor: "pointer",
  };

  let navigate = useNavigate()
  let [UpdateProduct, setUpdateProduct] = useState(null);


  let { id } = useParams();


  useEffect(() => {
    axios.get(`http://localhost:4000/products/${id}`)
        .then((response) => {
          setUpdateProduct(response.data);
        })
        console.log(id);
        
  }, []);


  let handleChange = (e) => {
    // console.log(e.target.value);
    // console.log(value,name);
    //   console.log(newproduct);
    // console.log(fieldName);

    let { value, name } = e.target;
   
      setUpdateProduct({
        ...UpdateProduct,
        [name]: value,
      });
    
  };
  
  

  let handleUpdate = (e) => {
    e.preventDefault();

    fetch(`http://localhost:4000/products/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(UpdateProduct),
    }).then(() => {
      alert("Saved successfully");
      navigate ("/products")
    });
  };
  
if (UpdateProduct !== null) {
    return (
    <Paper elevation={20} style={createStyle}>
      <Typography variant="h5" textAlign={"center"}>
        {""}Update Product{""}
      </Typography>
      <Grid2
        component="form"
        style={{ display: "grid", gap: "15px" }}
        onSubmit={handleUpdate}
      >
        <TextField
          value={UpdateProduct.title}
          id="outlined-basic"
          name="title"
          label="Tittle"
          variant="outlined"
          fullWidth
          onChange={handleChange}
        />
        <TextField
          value={UpdateProduct.category}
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
              value={UpdateProduct.rating}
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
              value={UpdateProduct.stock}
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
        <Button varient="contained" type="submit" color="success">
          SAVE
        </Button>
      </Grid2>
    </Paper>
  );
}
else {
    return (
      <Paper elevation={20} style={createStyle}>
        <Typography variant="h5" textAlign={"center"}>
          Loading...
        </Typography>
      </Paper>
    );
  }
  
};

export default UpdateProduct;
