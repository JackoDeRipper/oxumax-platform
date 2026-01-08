import "./WeeklyChart.css";

const days = ["B.e", "Ç.a", "Çər", "C.a", "Cüm", "Şən", "Bz"];

const WeeklyChart = ({ data }) => {
  const max = Math.max(...data);

  return (
    <div className="weekly-chart">
      <h3>📊 Həftəlik Aktivlik</h3>

      <div className="chart-bars">
        {data.map((value, i) => (
          <div className="bar-container" key={i}>
            <p className="bar-label">{days[i]}</p>
            <div
              className="bar"
              style={{
                height: `${(value / max) * 120}px`,
              }}
            ></div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WeeklyChart;
