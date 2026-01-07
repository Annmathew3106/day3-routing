import "./Home.css";

function Home() {
  return (
    <div className="home-container">
      <h1 className="home-title">HASH</h1>
      <div className="stars">
        {Array.from({ length: 50 }).map((_, i) => (
          <div
            key={i}
            className="star"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
          ></div>
        ))}
      </div>

      <div className="home-details">
        <p>
          Hash AI is a cutting-edge AI platform offering advanced intelligence,
          predictive analytics, and automation tools for businesses and developers.
        </p>
        <h2>Key Features</h2>
        <ul>
          <li>Advanced Machine Learning Models</li>
          <li>Real-time Analytics & Insights</li>
          <li>Scalable AI Infrastructure</li>
          <li>Secure and Reliable Platform</li>
          <li>User-friendly Dashboard & API</li>
        </ul>
      </div>
    </div>
  );
}

export default Home;
