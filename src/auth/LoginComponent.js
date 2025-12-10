import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import UseAuth from "../hooks/UseAuth";
import { Button, Paper, TextField } from "@mui/material";
import { useFormik } from "formik";
import * as yup from "yup";
import "./Logincomponent.scss";

function LoginComponent() {
  // const [isAuthenticated ,setAuth] = useState(false);
  const navigate = useNavigate();
  const isAuthenticated = UseAuth();
  useEffect(() => {
    // if (isAuthenticated) {
    //         navigate('/Pages')
    //     }
  }, []);

  const validationSchema = yup.object({
    email: yup
      .string("Enter Your Email")
      .email("Enter Valid Email")
      .required("Email is required"),
    password: yup
      .string("Enter Password")
      .min(8, "Password should be atleast 8 characters length")
      .required("Password is requird"),
  });

  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    validationSchema: validationSchema,
    onSubmit: (values) => {
      //Login Api call

      localStorage.setItem("token", "some-token");
      navigate("/dashboard");
    },
  });
  return (
    <>
      <div className="login-component">
        <Paper elevation={3} className="form-container">
          <h2>Login</h2>
          <form
            className="d-flex align-items-center flex-column"
            onSubmit={formik.handleSubmit}
          >
            <TextField
              fullWidth
              id="email"
              type="email"
              name="email"
              label="Email"
              className="text-field"
              value={formik.values.email}
              onChange={formik.handleChange}
              error={formik.touched.email && Boolean(formik.errors.email)}
              helperText={formik.touched.email && formik.errors.email}
            ></TextField>
            <TextField
              fullWidth
              id="password"
              type="password"
              name="password"
              label="Password"
              className="mb-3"
              value={formik.values.password}
              onChange={formik.handleChange}
              error={formik.touched.password && Boolean(formik.errors.password)}
              helperText={formik.touched.password && formik.errors.password}
            ></TextField>
            <Button variant="contained" className="submit-btn" type="submit">
              Login
            </Button>
          </form>
        </Paper>
      </div>
    </>
  );
}

export default LoginComponent;
