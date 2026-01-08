import React, { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { useNavigate } from "react-router-dom"; // ✅ import here
import "./ExamSwitcher.css";

const examData = {
  school: {
    label: "Məktəb",
    img: "/Assets/Images/school.png",
    options: ["Azərbaycan Dili", "English", "Riyaziyyat"],
  },
  uni: {
    label: "Universitet",
    img: "/Assets/Images/university.webp",
    options: ["Azərbaycan Dili", "Tarix", "Ədəbiyyat"],
  },
};

const ExamBlock = ({ type, label, img, options }) => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate(); // ✅ Must be inside the component

  const toggle = () => setIsOpen((prev) => !prev);

  const handleOptionClick = (option) => {
    if (option === "English" && type === "school") {
      navigate("/intro");
    } else {
      console.log(`${option} clicked`);
    }
  };

  return (
    <div className={`exam-block ${type} ${isOpen ? "expanded" : "compact"}`}>
      <div className="exam-header" onClick={toggle}>
        <img src={img} alt={label} />
        <span>{label}</span>
        {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
      </div>

      <div className={`exam-slider ${isOpen ? "open" : "closed"}`}>
        {options.map((opt, idx) => (
          <div
            className="exam-option"
            key={idx}
            onClick={() => handleOptionClick(opt)}
          >
            {opt}
          </div>
        ))}
      </div>
    </div>
  );
};

const ExamSwitcher = () => {
  return (
    <div className="exam-section-wrapper">
      <h2 className="exam-section-title">İmtahanlar</h2>
      <div className="exam-switcher-wrapper">
        {Object.entries(examData).map(([key, data]) => (
          <ExamBlock
            key={key}
            type={key}
            label={data.label}
            img={data.img}
            options={data.options}
          />
        ))}
      </div>
    </div>
  );
};

export default ExamSwitcher;
