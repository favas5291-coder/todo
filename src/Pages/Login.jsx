import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

import "./login.css";
import backgroundImage from "../assets/bacground.jpg";
import CustomButton from "../components/buttons/CustomButton";

import { Formik, Form, Field } from "formik";
import * as Yup from "yup";

// Validation schema
const LoginSchema = Yup.object().shape({
  email: Yup.string()
    .email("Invalid email")
    .required("Email is required"),

  password: Yup.string().required("Password is required"),
});

function Login() {
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  return (
    <div
      className="login-page"
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      <div className="login-container">
        <h1>Login</h1>

        <Formik
          initialValues={{
            email: "",
            password: "",
          }}
          validationSchema={LoginSchema}
          onSubmit={(values) => {
            const users = JSON.parse(localStorage.getItem("users") || "[]");

            const user = users.find(
              (user) =>
                user.email.toLowerCase() === values.email.toLowerCase() &&
                user.password === values.password
            );

            if (user) {
              localStorage.setItem("loggedIn", "true");
              localStorage.setItem("correntUser", JSON.stringify(user));

              setMessage("Login successful");
              navigate("/home");
            } else {
              setMessage("Invalid email or password");
            }
          }}
        >
          {({ errors, touched }) => (
            <Form>
              <Field
                className="input-field"
                type="email"
                name="email"
                placeholder="Enter email"
              />

              {errors.email && touched.email ? (
                <p className="message1">{errors.email}</p>
              ) : null}

              <Field
                className="input-field"
                type="password"
                name="password"
                placeholder="Enter password"
              />

              {errors.password && touched.password ? (
                <p className="message1">{errors.password}</p>
              ) : null}

              <CustomButton text="Login" type="submit" />

              <p>
                Don't have an account? <Link to="/signup">Sign Up</Link>
              </p>

              <p className="message1">{message}</p>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
}

export default Login;