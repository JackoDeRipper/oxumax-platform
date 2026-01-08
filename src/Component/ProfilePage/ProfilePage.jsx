import React, { useState } from "react";
import "./ProfilePage.css";

import StreakCard from "./StreakCard.jsx";
import WeeklyChart from "./WeeklyChart.jsx";
import MistakeAnalysis from "./MistakeAnalysis.jsx";
import PremiumCard from "./PremiumCard.jsx";

const ProfilePage = () => {
  const [sliderOpen, setSliderOpen] = useState(false);

  return (
    <div className="profile-page-container">

      {/* ======================= HEADER ======================= */}
      <div className="profile-header">
        <img
          id="AvatarInProfilePage"
          className="profile-pic"
          src="/Assets/Images/profile.jpg"
          alt="profile"
          onClick={() => setSliderOpen(true)}
        />
        <h2 className="profile-name">İstifadəçi Adı</h2>
        <p className="profile-email">abituriyent@gmail.com</p>
      </div>

      {/* ======================= NEW FEATURE CARDS ======================= */}
      <StreakCard
        lastActiveDates={[
          "2025-01-21",
          "2025-01-20",
          "2025-01-19",
          "2025-01-18"
        ]}
      />

      <WeeklyChart data={[40, 65, 15, 50, 25, 55, 35]} />

      <MistakeAnalysis
        subject="Azərbaycan dili"
        type="Durğu işarələri"
        total={32}
      />


      {/* ======================= MAIN PROFILE STATS ======================= */}
      <div className="profile-stats">
        <h3>Ümumi Məlumat</h3>

        <div className="stats-box">
          <p>Ad: <span>Jeyhun Safarov</span></p>
          <p>Qrup: <span>3</span></p>
          <p>Doğum tarixi: <span>7 Noyabr, 1996</span></p>
          <p>Oxuduğu məktəb: <span>258</span></p>
        </div>

        <div className="stats-box">
          <p>Ümumi qiymətləndirmə uğuru: <span>72%</span></p>
          <p>Aylıq qiymətləndirmə uğuru: <span>78%</span></p>
          <p>Son sınaqda nəticə: <span>355</span></p>
          <p>Ən yaxşı fənn: <span>İngilis Dili</span></p>
        </div>

        <h3>Fənlər üzrə uğur</h3>

        <div className="stats-section">
          <h4>Mərkəzləşmiş İmtahanlar</h4>
          <p>İngilis dili: <span>76%</span></p>
          <p>Riyaziyyat: <span>92%</span></p>
          <p>Azərbaycan Dili: <span>88%</span></p>
        </div>

        <div className="stats-section">
          <h4>Qrup İmtahanları</h4>
          <p>Ədəbiyyat: <span>75%</span></p>
          <p>Azərbaycan Dili: <span>80%</span></p>
          <p>Tarix: <span>93%</span></p>
        </div>
      </div>
      <PremiumCard isPremium={true} daysLeft={23} />

      {/* ======================= SETTINGS ======================= */}
      <div className="profile-settings">
        <button className="settings-btn">Redaktə et</button>
        <button className="settings-btn">Şifrəni yenilə</button>
        <button className="logout-btn">Hesabdan çıxış</button>
      </div>

    </div>
  );
};

export default ProfilePage;
