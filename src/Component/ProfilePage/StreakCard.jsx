import "./StreakCard.css";

const calculateStreak = (dates) => {
  if (!dates || dates.length === 0) return 0;

  const sorted = [...dates].sort((a, b) => new Date(b) - new Date(a));

  let streak = 1;
  const today = new Date();
  let checkDate = new Date(sorted[0]);

  if (
    today.toDateString() !== checkDate.toDateString() &&
    today - checkDate > 24 * 60 * 60 * 1000
  ) {
    return 0;
  }

  for (let i = 1; i < sorted.length; i++) {
    const current = new Date(sorted[i]);
    const prev = new Date(sorted[i - 1]);

    const diff = (prev - current) / (1000 * 60 * 60 * 24);

    if (diff === 1) streak++;
    else break;
  }

  return streak;
};

const StreakCard = ({ lastActiveDates }) => {

  return (
    <div className="streak-card">
      <h3>ARDICIL DƏRS GÜNLƏRİ</h3>
      <p className="streak-number">42 gün</p>
      <p className="streak-sub">
        Davam et! Hədəfə doğru irəliləyirsən.
      </p>
    </div>
  );
};

export default StreakCard;
