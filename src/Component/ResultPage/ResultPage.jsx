import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./ResultPage.css";

const ResultPage = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const correct = state?.correct ?? 0;
  const wrong = state?.wrong ?? 0;
  const total = state?.total ?? (correct + wrong);
  const percent = total > 0 ? Math.round((correct / total) * 100) : 0;

  return (
    <div className="result-page">
      <div className="result-card">
        <h1>Test tamamlandı!</h1>
        <p className="result-summary">Düzgün:&nbsp;
          <span className="good">{correct}</span>
          <br></br>
          Səhv: <span className="bad">{wrong}</span></p>
        <p className="result-percent">{percent}% uğur</p>
        <div className="result-actions">
          <button onClick={() => navigate("/")}>Ana səhifə</button>
          <button onClick={() => { localStorage.removeItem("oxu_answers"); localStorage.removeItem("oxu_status"); navigate("/", { replace: true }); }}>Yenidən</button>
        </div>
      </div>
    </div>
  );
};

export default ResultPage;
