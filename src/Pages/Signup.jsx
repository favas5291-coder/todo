import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import "./signup.css";
import backgroundImage from "../assets/bacground.jpg";
import CustomButton from "../components/buttons/CustomButton";

function Signup() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (message) setMessage("");
  };

  const handleSignup = (e) => {
    e.preventDefault();

    const name = formData.name.trim();
    const email = formData.email.trim();
    const password = formData.password;
    const confirmPassword = formData.confirmPassword;

    if (!name) {
      setMessage("Please enter your name");
      return;
    }

    if (!email) {
      setMessage("Please enter email");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setMessage("Please enter a valid email");
      return;
    }

    if (!password) {
      setMessage("Please enter password");
      return;
    }

    if (password !== confirmPassword) {
      setMessage("Passwords do not match");
      return;
    }

    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const emailExists = users.some(
      (user) => user.email.toLowerCase() === email.toLowerCase()
    );

    if (emailExists) {
      setMessage("Email already exists");
      return;
    }

    const newUser = {
      name,
      email,
      password,
    };

    localStorage.setItem("users", JSON.stringify([...users, newUser]));
    setMessage("Signup successful");
    navigate("/login");
  };

  return (
    <div
      className="signup-page"
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      <div className="signup-container">
        <h1>Sign Up</h1>

        <form onSubmit={handleSignup}>
          <input
            className="input-field"
            type="text"
            name="name"
            placeholder="Enter your name"
            value={formData.name}
            onChange={handleChange}
          />

          <input
            className="input-field"
            type="email"
            name="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
          />

          <input
            className="input-field"
            type="password"
            name="password"
            placeholder="Enter your password"
            value={formData.password}
            onChange={handleChange}
          />

          <input
            className="input-field"
            type="password"
            name="confirmPassword"
            placeholder="Confirm your password"
            value={formData.confirmPassword}
            onChange={handleChange}
          />

          <CustomButton text="Signup" type="submit" />

          <p>
            Already have an account? <Link to="/login">Login</Link>
          </p>
          <p className="message1">{message}</p>
        </form>
      </div>
    </div>
  );
}

export default Signup;