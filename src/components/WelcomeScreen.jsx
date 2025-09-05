export default function WelcomeScreen({ onStart }) {
  return (
    <div className="welcome">
      <div className="welcome-inner">
        <div className="title">
          <h1 className="title-main">BMI</h1>
          <h2 className="title-sub">Calculator</h2>
        </div>
        <p className="subtitle">
          Welcome to BMI Calculator, your personal tool for tracking your Body Mass Index (BMI) and monitoring your health journey.
        </p>
        <div className="cta">
          <button onClick={onStart} className="btn-primary">START</button>
          <div className="btn-glow" />
        </div>
      </div>
    </div>
  );
}