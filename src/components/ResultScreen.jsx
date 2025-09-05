export default function ResultScreen({ result, formData, onRetry, onBack }) {
  const getBorderGradient = (category) => {
    switch ((category || '').toLowerCase()) {
      case 'underweight':
        return 'linear-gradient(135deg, #3b82f6, #1d4ed8)'; // Blue gradient
      case 'normal weight':
        return 'linear-gradient(135deg, #10b981, #059669)'; // Green gradient
      case 'overweight':
        return 'linear-gradient(135deg, #f59e0b, #d97706)'; // Orange gradient
      case 'obese':
        return 'linear-gradient(135deg, #ef4444, #dc2626)'; // Red gradient
      default:
        return 'linear-gradient(135deg, #f1f5f9, #e2e8f0)'; // Default gray gradient
    }
  };

  const borderGradient = getBorderGradient(result?.category);
  const slug =
    (result?.category || '')
      .replace(/\s+/g, '-')
      .toLowerCase();

  return (
    <div className="result">
      <div className="header">
        <h1 className="heading">Result</h1>
        <p className="muted">Your BMI calculation results</p>
      </div>

      <div className="bmi-circle-wrap">
        <div className="bmi-circle-gradient" style={{ background: borderGradient }}>
          <div className="bmi-circle">
            <div className="bmi-value">{Number(result?.bmi || 0).toFixed(1)}</div>
            <div className={`bmi-category cat-${slug}`}>{result?.category}</div>
          </div>
        </div>
      </div>

      <div className="units">Kg/m²</div>

      <div className="info-chip">
        Height: <strong>{formData?.height} cm</strong> | Weight:{' '}
        <strong>{formData?.weight} kg</strong>
      </div>

      <div className="card">
        <h3 className="card-title">Health Assessment</h3>
        <p className="card-text">{result?.description}</p>
      </div>

      <div className="actions" style={{ marginTop: '20px' }}>
        <button onClick={onRetry} className="btn-primary" type="button">Retry</button>
        <button onClick={onBack} className="btn-secondary" type="button">Back to Start</button>
      </div>

      <div className="dots">
        <span /><span /><span />
      </div>
    </div>
  );
}