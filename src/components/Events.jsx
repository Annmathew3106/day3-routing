import "./Events.css";

function Events() {
  return (
    <div className="events-page">
      <h1 className="events-title">Hash AI Events</h1>

      <div className="events-grid">
        <div className="event-card">
          <h2>AI Innovation Summit</h2>
          <p>Exploring next-generation AI technologies and breakthroughs.</p>
        </div>

        <div className="event-card">
          <h2>Machine Learning Workshop</h2>
          <p>Hands-on training with real-world machine learning models.</p>
        </div>

        <div className="event-card">
          <h2>Data Intelligence Forum</h2>
          <p>Insights into data-driven decision making and analytics.</p>
        </div>

        <div className="event-card">
          <h2>Ethical AI Conference</h2>
          <p>Discussions on responsible and transparent AI development.</p>
        </div>

        <div className="event-card">
          <h2>Startup Pitch Day</h2>
          <p>Innovative AI startups presenting transformative ideas.</p>
        </div>

        <div className="event-card">
          <h2>Future Tech Meetup</h2>
          <p>Networking and discussions on emerging AI trends.</p>
        </div>
      </div>
    </div>
  );
}

export default Events;
