// src/components/Header/Header.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import ProfileSlider from "../ProfileSlider/ProfileSlider";
import "./Header.css";

const Header = () => {
  const [sliderOpen, setSliderOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <>
      <div className="header">
        <span className="user-name">Jeyhun</span>
        <img
          className="logo"
          src="/Assets/Images/logo.png"
          alt="logo"
          onClick={() => navigate("/")}
          style={{ cursor: "pointer" }}
        />
        <img
          className="profile-pic"
          src="/Assets/Images/profile.jpg"
          alt="profile"
          onClick={() => setSliderOpen(true)}
        />
      </div>

      <ProfileSlider isOpen={sliderOpen} onClose={() => setSliderOpen(false)} />
    </>
  );
};

export default Header;
