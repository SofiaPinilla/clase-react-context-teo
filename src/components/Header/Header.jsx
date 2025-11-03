import React from "react";
import { Link } from "react-router-dom";
import { useContext } from "react";
import { UserContext } from "../../context/UserContext/UserState";

const Header = () => {
  const {token, logout} = useContext(UserContext)
  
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
