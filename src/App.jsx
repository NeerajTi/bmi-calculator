import { useState } from 'react';
import WelcomeScreen from './components/WelcomeScreen.jsx';
import InputScreen from './components/InputScreen.jsx';
import ResultScreen from './components/ResultScreen.jsx';
import './page.css';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('welcome'); // 'welcome' | 'input' | 'result'
  const [bmiResult, setBmiResult] = useState(null);
  const [formData, setFormData] = useState({
    gender: 'male', // 'male' | 'female'
    height: 0,      // cm
    weight: 0,      // kg
    age: 0          // years
  });

  const handleStart = () => setCurrentScreen('input');

  const handleCalculate = (data) => {
    setFormData(data);

    const heightInMeters = data.height / 100;
    if (!heightInMeters || !isFinite(heightInMeters) || heightInMeters <= 0) {
      setBmiResult({
        bmi: 0,
        category: 'Invalid',
        color: 'gray',
        description: 'Please enter a valid height greater than 0.'
      });
      setCurrentScreen('result');
      return;
    }

    const bmi = data.weight / (heightInMeters * heightInMeters);

    let category, color, description;
    if (bmi < 18.5) {
      category = 'Underweight';
      color = 'blue';
      description = 'A BMI below 18.5 is in the underweight category. Consider consulting a healthcare provider for healthy weight gain strategies.';
    } else if (bmi < 25) {
      category = 'Normal weight';
      color = 'green';
      description = 'Great! You are within the healthy weight range. Maintain your current lifestyle and regular physical activities.';
    } else if (bmi < 30) {
      category = 'Overweight';
      color = 'orange';
      description = 'A BMI of 25.00 - 29.9 is in the overweight category for adults of your height. Choose healthier foods and do more regular physical activities to reduce the risks.';
    } else {
      category = 'Obese';
      color = 'red';
      description = "A BMI of 30 or higher is in the obese category. It's recommended to consult a healthcare provider for weight management strategies.";
    }

    setBmiResult({ bmi, category, color, description });
    setCurrentScreen('result');
  };

  const handleRetry = () => setCurrentScreen('input');
  const handleBackToStart = () => { setCurrentScreen('welcome'); setBmiResult(null); };

  const handleBack = () => {
    if (currentScreen === 'result') setCurrentScreen('input');
    else if (currentScreen === 'input') setCurrentScreen('welcome');
  };

  return (
    <main className="app">
      {/* Background blobs */}
      <div className="bg-decorations">
        <span className="blob blob-a" />
        <span className="blob blob-b" />
        <span className="blob blob-c" />
        <span className="blob blob-d" />
      </div>

      {/* Sticky Header */}
      <div className="sticky-header">
        {currentScreen !== 'welcome' && (
          <button onClick={handleBack} className="header-back-btn" aria-label="Back">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none"
                 xmlns="http://www.w3.org/2000/svg">
              <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2"
                    strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        )}
        <h1 className="header-title">BMI Calculator</h1>
      </div>

      <div className="content">
        {currentScreen === 'welcome' && (
          <WelcomeScreen onStart={handleStart} />
        )}
        {currentScreen === 'input' && (
          <InputScreen
            formData={formData}
            onCalculate={handleCalculate}
            onBack={handleBackToStart}
          />
        )}
        {currentScreen === 'result' && bmiResult && (
          <ResultScreen
            result={bmiResult}
            formData={formData}
            onRetry={handleRetry}
            onBack={handleBackToStart}
          />
        )}
      </div>
    </main>
  );
}