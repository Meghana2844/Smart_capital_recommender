const StartupRecommendations = ({ results }) => {
  return (
    <div>
      <h3>Recommendations</h3>

      {results.map((item, index) => (
        <div key={index} className="result-card">
          <h4>{item.name}</h4>

          <div className="result-meta">
            <span
              className={`badge ${
                item.type === "Investor"
                  ? "investor"
                  : item.type === "Incubator"
                  ? "incubator"
                  : "grant"
              }`}
            >
              {item.type}
            </span>

            <span>{item.location}</span>
          </div>

          <p><strong>Match Score:</strong> {item.confidence}%</p>

          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{ width: `${item.confidence}%` }}
            ></div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default StartupRecommendations;