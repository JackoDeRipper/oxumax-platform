import { useNavigate } from "react-router-dom";
import "./GroupSubjectSelector.css";

const GroupSubjectSelector = () => {
  const navigate = useNavigate();

  const handleClick = (subject) => {
    if (subject === "Tarix") {
      navigate("/history-questions");
    } else {
      console.log(`${subject} clicked`);
    }
  };

  return (
    <div className="group-subject-wrapper">
      <h2 className="group-subject-header">Qrup İmtahanı</h2>

      <div className="group-subject-cards">
        <div
          className="group-subject-card"
          onClick={() => handleClick("Azərbaycan Dili")}
        >
          <img src="/Assets/Images/azerbaijan.png" alt="Azərbaycan Dili" />
          <p>Azərbaycan Dili</p>
        </div>

        <div
          className="group-subject-card"
          onClick={() => handleClick("Tarix")}
        >
          <img src="/Assets/Images/history.webp" alt="Tarix" />
          <p>Tarix</p>
        </div>

        <div
          className="group-subject-card"
          onClick={() => handleClick("Ədəbiyyat")}
        >
          <img src="/Assets/Images/literature.png" alt="Ədəbiyyat" />
          <p>Ədəbiyyat</p>
        </div>
      </div>
    </div>
  );
};

export default GroupSubjectSelector;
