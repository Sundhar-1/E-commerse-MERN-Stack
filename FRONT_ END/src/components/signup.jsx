import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import React, { useState } from "react";
import Paper from "@mui/material/Paper";
import { useForm } from "react-hook-form";
import Button from "@mui/material/Button";
import * as Yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { useNavigate } from "react-router-dom";

let renderCount = 0;

let schema = Yup.object().shape({
  name: Yup.string()
    .required("Name is required")
    .matches(/^[A-Za-z][a-z][a-z]+$/, "enter your full name"),
  email: Yup.string()
    .email()
    .required("Email is required")
    .matches(
      /^[A-Za-z0-9]+@[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?(?:\.[A-Za-z]{2,})+$/,
      "enter a valid email"
    ),
  age: Yup.number()
    .integer()
    .positive()
    .required("Enter your age")
    .min(18, "enter age between 18 to 30")
    .max(30, "enter age between 18 to 30"),
  Password: Yup.string()
    .required("Password is required")
    .matches(
      /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/,
      "enter a valid Password"
    ),
  Cpassword: Yup.string().oneOf(
    [Yup.ref("Password"), null],
    "password is not match"
  ),
});


const signup = () => {
  let paperStyle = {
    padding: "20px",
    margin: "20px auto",
    width: 400,
    cursor: "pointer",
    display: "grid",
    gap: "20px",
  };
  renderCount++;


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
        {""}Create Account{""}
      </Typography>
      <TextField
        label="UserName"
        {...register("name")}
        error={!!errors.name}
        helperText={errors.name?.message}
      />
      <TextField
        label="Email"
        {...register("email")}
        error={!!errors.email}
        helperText={errors.email?.message}
      />
      <TextField
        label="Age"
        {...register("age")}
        error={!!errors.age}
        helperText={errors.age?.message}
      />
      <TextField
        label="Password"
        {...register("Password")}
        error={!!errors.Password}
        helperText={errors.Password?.message}
      />
      <TextField
        label="Cofirm Password"
        {...register("Cpassword")}
        error={!!errors.Cpassword}
        helperText={errors.Cpassword?.message}
      />
      <Button variant="contained" type="submit">
        SignUp
      </Button>
    </Paper>
  );
};

export default signup;
