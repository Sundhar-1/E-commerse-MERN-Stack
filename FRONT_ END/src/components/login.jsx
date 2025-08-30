import React from 'react'
import { useNavigate, useParams } from 'react-router-dom';
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { useState } from "react";
import Paper from "@mui/material/Paper";
import { useForm } from "react-hook-form";
import Button from "@mui/material/Button";
import * as Yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";

let schema = Yup.object().shape({
  name: Yup.string()
    .required("Name is required")
    .matches(/^[A-Za-z][a-z][a-z]+$/, "enter your full name"),
  Password: Yup.string()
    .required("Password is required")
    .matches(/^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/,"enter a valid Password")
});

const login = () => {
    let paperStyle = {
        padding: "20px",
        margin: "20px auto",
        width: 400,
        cursor: "pointer",
        display: "grid",
        gap: "20px",
      };
    
      let {
        register,
        handleSubmit,
        formState: { errors },
      } = useForm({
        resolver: yupResolver(schema),
      });
    
      let [input, setinput] = useState("");
    
      let handleData = (data) => {
        console.log(data);
      };
    
      return (
        <Paper
          elevation={20}
          style={paperStyle}
          component={"form"}
          onSubmit={handleSubmit(handleData)}
        >
          <Typography variant="h6" textAlign={"center"}>
            {""} LOGIN {""}
          </Typography>
          <TextField
            label="UserName"
            {...register("name")}
            error={!!errors.name}
            helperText={errors.name?.message}
          />
          <TextField
            label="Password"
            {...register("Password")}
            error={!!errors.Password}
            helperText={errors.Password?.message}
          />
          <Button variant="contained" type="submit">
            Login
          </Button>
        </Paper>
      );
};

export default login