import { useState } from 'react';

export default function InputScreen({ formData, onCalculate, onBack }) {
  const [data, setData] = useState({
    gender: formData.gender,
    height: 0,
    weight: 0,
    age: 0,
  });

  const handleGenderSelect = (gender) => {
    setData((prev) => ({ ...prev, gender }));
  };

  const handleHeightField = (value) => {
    const n = Number(value.replace(/[^0-9]/g, ''));
    if (Number.isNaN(n)) return;
    setData((prev) => ({ ...prev, height: n }));
  };

  const handleWeightField = (value) => {
    const n = Number(value.replace(/[^0-9]/g, ''));
    if (Number.isNaN(n)) return;
    setData((prev) => ({ ...prev, weight: n }));
  };

  const handleAgeField = (value) => {
    const n = Number(value.replace(/[^0-9]/g, ''));
    if (Number.isNaN(n)) return;
    setData((prev) => ({ ...prev, age: n }));
  };

  const handleCalculateClick = () => {
    if (data.height <= 0 || data.weight <= 0 || data.age <= 0) {
      const missing = [];
      if (data.height <= 0) missing.push('Height');
      if (data.weight <= 0) missing.push('Weight');
      if (data.age <= 0) missing.push('Age');
      alert(`Please enter ${missing.join(', ')} values to calculate BMI.`);
      return;
    }
    onCalculate(data);
  };

  return (
    <div className="input-screen">
      <div className="section">
        <label className="label">Select Gender</label>
        <div className="gender">
          <button
            onClick={() => handleGenderSelect('male')}
            className={`gender-card ${data.gender === 'male' ? 'active male' : ''}`}
            type="button"
          >
            <div className="gender-icon">♂</div>
            <div className="gender-text">Male</div>
          </button>
          <button
            onClick={() => handleGenderSelect('female')}
            className={`gender-card ${data.gender === 'female' ? 'active female' : ''}`}
            type="button"
          >
            <div className="gender-icon">♀</div>
            <div className="gender-text">Female</div>
          </button>
        </div>
      </div>

      <div className="section">
        <label className="label">Height</label>
        <div className="card">
          <div className="simple-input">
            <input
              inputMode="numeric"
              pattern="[0-9]*"
              value={data.height > 0 ? String(data.height) : ''}
              onChange={(e) => handleHeightField(e.target.value)}
              placeholder="172"
              className="field"
              maxLength={3}
            />
          </div>
          <div className="unit">cm</div>
        </div>
      </div>

      <div className="section two-col">
        <div>
          <label className="label">Weight</label>
          <div className="card">
            <div className="simple-input">
              <input
                inputMode="numeric"
                pattern="[0-9]*"
                value={data.weight > 0 ? String(data.weight) : ''}
                onChange={(e) => handleWeightField(e.target.value)}
                placeholder="78"
                className="field"
                maxLength={3}
              />
            </div>
            <div className="unit">kg</div>
          </div>
        </div>

        <div>
          <label className="label">Age</label>
          <div className="card">
            <div className="simple-input">
              <input
                inputMode="numeric"
                pattern="[0-9]*"
                value={data.age > 0 ? String(data.age) : ''}
                onChange={(e) => handleAgeField(e.target.value)}
                placeholder="35"
                className="field"
                maxLength={2}
              />
            </div>
            <div className="unit">years</div>
          </div>
        </div>
      </div>

      <div className="footer">
        {/* Optional back button if you want to use onBack */}
        {/* <button className="btn-secondary" onClick={onBack} type="button">Back</button> */}

        <div className="button-container" style={{ marginTop: '20px' }}>
          <button onClick={handleCalculateClick} className="btn-primary" type="button">
            Calculate BMI
          </button>
        </div>
      </div>
    </div>
  );
}