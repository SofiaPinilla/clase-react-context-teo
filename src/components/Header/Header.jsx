import React from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { useContext } from "react";
import { UserContext } from "../../context/UserContext/UserState";

const Header = () => {
  const {token} = useContext(UserContext)
  
  const logout = async () => {
    console.log("Me estoy deslogueando");
    await axios.delete("http://localhost:8000/api/logout", {
      headers: {
        Authorization: "Bearer " + token,
      },
    });
    localStorage.clear();
  };

  return (
    <div>
      Header
      <Link to="/">/ Home /</Link>
      {token ? (
        <>
          <Link to="/profile"> Profile / </Link>
          <button onClick={logout}>Logout</button>
        </>
      ) : (
        <>
          <Link to="/login"> Login / </Link>
          <Link to="/register">Register</Link>
        </>
      )}
    </div>
  );
};

export default Header;
