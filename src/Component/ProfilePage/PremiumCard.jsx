import "./PremiumCard.css";

const PremiumCard = ({ isPremium, daysLeft }) => {
  return (
    <div className={`premium-card ${isPremium ? "active" : "inactive"}`}>
      <h3>⭐ Premium Status</h3>

      {isPremium ? (
        <>
          <p className="premium-on">Aktiv</p>
          <p className="premium-days">{daysLeft} gün qaldı</p>
        </>
      ) : (
        <p className="premium-off">Aktiv deyil — Premium əldə et</p>
      )}
    </div>
  );
};

export default PremiumCard;
