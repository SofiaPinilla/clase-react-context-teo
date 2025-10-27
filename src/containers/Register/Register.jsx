import React, { useState } from "react";
import axios from "axios"

const Register = () => {
  const initialValue = {
    name: "",
    email: "",
    password: "",
    password_confirmation: "",
  };
  const [formData, setFormData] = useState(initialValue);
  const { name, email, password, password_confirmation } = formData;
  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async(e) => {
    e.preventDefault();
    console.log("resultado: ", formData)
    await axios.post("http://localhost:8000/api/register",formData)
    setFormData(initialValue);
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="name"
          onChange={handleInputChange}
          name="name"
          value={name}
        />
        <input
          type="email"
          placeholder="email"
          onChange={handleInputChange}
          name="email"
          value={email}
        />
        <input
          type="password"
          placeholder="password"
          onChange={handleInputChange}
          name="password"
          value={password}
        />
        <input
          type="password"
          placeholder="password confirmation"
          onChange={handleInputChange}
          name="password_confirmation"
          value={password_confirmation}
        />
        <input type="submit" value="Send" />
      </form>
    </div>
  );
};

export default Register;
