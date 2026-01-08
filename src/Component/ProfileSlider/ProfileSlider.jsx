import "./ProfileSlider.css";
import { useNavigate } from "react-router-dom";

const ProfileSlider = ({ isOpen, onClose }) => {
  const navigate = useNavigate();

  const goToProfile = () => {
    navigate("/profile");
    onClose();
  };

  return (
    <div className={`profile-slider ${isOpen ? "open" : ""}`}>
      <button className="close-btn" onClick={onClose}>✕</button>
      <ul>
        <li onClick={goToProfile}>Profilim</li>
        <li>Buraxılış Testləri</li>
        <li>Qrup Testləri</li>
        <li>Sınaq</li>
        <li>Ayarlamalar</li>
      </ul>
    </div>
  );
};

export default ProfileSlider;
