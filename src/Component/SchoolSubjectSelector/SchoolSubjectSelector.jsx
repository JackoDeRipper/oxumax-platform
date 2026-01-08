import "./SchoolSubjectSelector.css";

const SubjectSelector = () => {
  const handleClick = (subject) => {
    console.log(`${subject} clicked`);
    // You can add navigation or logic here later
  };

  return (
    <div className="subject-selector-wrapper">
      <h2 className="subject-header">Buraxılış İmtahanı</h2>
      <div className="subject-cards">
        <div className="subject-card" onClick={() => handleClick("Azərbaycan Dili")}>
          <img src="/Assets/Images/azerbaijan.png" alt="Azərbaycan Dili" />
          <p>Azərbaycan Dili</p>
        </div>

        <div className="subject-card" onClick={() => handleClick("Riyaziyyat")}>
          <img src="/Assets/Images/math.webp" alt="Riyaziyyat" />
          <p>Riyaziyyat</p>
        </div>

        <div className="subject-card" onClick={() => handleClick("English")}>
          <img src="/Assets/Images/english.png" alt="English" />
          <p>English</p>
        </div>
      </div>
    </div>
  );
};

export default SubjectSelector;
