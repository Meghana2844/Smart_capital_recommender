const StartupRecommendations = ({ results }) => {
  if (!results || results.length === 0) {
    return (
      <div className="recommendations-empty">
        <div className="empty-icon">
          <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
        <h3>No Recommendations Yet</h3>
        <p>Fill in your startup details to get personalized recommendations</p>
      </div>
    );
  }

  const groupedResults = results.reduce((acc, item) => {
    const type = item.type || "Other";
    if (!acc[type]) acc[type] = [];
    acc[type].push(item);
    return acc;
  }, {});

  return (
    <div className="recommendations-section">
      <div className="recommendations-header">
        <h3>Recommended for You</h3>
        <span className="result-count">{results.length} matches found</span>
      </div>

      {Object.entries(groupedResults).map(([type, items]) => (
        <div key={type} className="recommendation-group">
          <h4 className={`group-title ${type.toLowerCase()}`}>{type}s</h4>
          <div className="recommendations-grid">
            {items.map((item, index) => (
              <div key={index} className="recommendation-card">
                <div className="card-header">
                  <h5>{item.name}</h5>
                </div>
                <div className="card-details">
                  <div className="detail-row">
                    <span className="location-text">{item.location}</span>
                  </div>
                  <div className="detail-row match-row">
                    <span className="match-label">Match Score</span>
                    <span className="match-value">{item.confidence}%</span>
                  </div>
                </div>
                <div className="match-score">
                  <div className="score-bar">
                    <div
                      className="score-fill"
                      style={{ width: `${item.confidence}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default StartupRecommendations;