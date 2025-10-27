import React from "react";
import axios from "axios";
import { useEffect } from "react";
import { useState } from "react";

const Profile = () => {
  const [user, setUser] = useState(null);
  
  const getProfile = async () => {
    const token = localStorage.getItem("token");
    const res = await axios.get("http://localhost:8000/api/profile", {
      headers: {
        Authorization: "Bearer " + token,
      },
    });
    console.log(res.data.user);
    setUser(res.data.user);
  };

  useEffect(() => {
    getProfile();
  }, []);

  if (!user) {
    return <p>Cargando usuario...</p>;
  }

  return (
    <div>
      Profile
      <p>{user.name}</p>
      <p>{user.email}</p>
    </div>
  );
};

export default Profile;
