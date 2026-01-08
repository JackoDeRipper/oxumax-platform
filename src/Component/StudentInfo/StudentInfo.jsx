import { useState } from "react";
import "./StudentInfo.css";
import { ChevronDown, ChevronUp } from "lucide-react";

const StudentInfo = () => {
  const [showMore, setShowMore] = useState(false);

  return (
    <div className="student-info-wrapper">
      <div className="student-left">
        <div className="student-img-container">
          <img src="/Assets/Images/GroupLogo.png" alt="Profile" className="student-img" />
        </div>
      </div>

      <div className="student-right">
        <div className="student-info-main">
          <p>Ümumi qiymətləndirmə uğuru: <span>72%</span></p>
          <p>Aylıq qiymətləndirmə uğuru: <span>78%</span></p>
          <p>Son sınaqda qiymətləndirmə: <span>355</span></p>
          <p>Ən yaxşı fənn: <span>İngilis Dili</span></p>
        </div>

        <button className="toggle-btn" onClick={() => setShowMore(!showMore)}>
          {showMore ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
        </button>

        <div className={`student-info-extra ${showMore ? "show" : ""}`}>
          <h4>Mərkəzləşmiş</h4>
          <p>İngilis dili ümumi qiymətləndirmə uğuru: <span>76%</span></p>
          <p>Riyaziyyat ümumi qiymətləndirmə uğuru: <span>92%</span></p>
          <p>Azərbaycan Dili ümumi qiymətləndirmə uğuru: <span>88%</span></p>

          <h4>Qrup İmtahanı</h4>
          <p>Ədəbiyyat ümumi qiymətləndirmə uğuru: <span>75%</span></p>
          <p>Azərbaycan Dili ümumi qiymətləndirmə uğuru: <span>80%</span></p>
          <p>Tarix ümumi qiymətləndirmə uğuru: <span>93%</span></p>
        </div>
      </div>
    </div>
  );
};

export default StudentInfo;
