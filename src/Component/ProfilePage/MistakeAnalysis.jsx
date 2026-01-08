import "./MistakeAnalysis.css";

const MistakeAnalysis = ({ subject, type, total }) => {
  return (
    <div className="mistake-card">
      <h3>❗ Səhv Analizi</h3>

      <p>
        Ən çox səhv etdiyin fənn: <span>{subject}</span>
      </p>

      <p>
        Səhv növü: <span>{type}</span>
      </p>

      <p>
        Ümumi səhvlər: <span>{total}</span>
      </p>
    </div>
  );
};

export default MistakeAnalysis;
