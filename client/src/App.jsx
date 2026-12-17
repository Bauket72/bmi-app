import { useState } from 'react';

function App() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [bmi, setBmi] = useState(null);
  const [message, setMessage] = useState('');

  // Uses the .env variable (falls back to localhost if missing)
  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

  const handleSave = async (e) => {
    e.preventDefault();
    const res = await fetch(`${API_URL}/api/bmi`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password, heightCm: height, weightKg: weight }),
    });
    const data = await res.json();
    if (res.ok) {
      setBmi(data.bmi);
      setMessage('Saved!');
    } else {
      setMessage(data.error);
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    const res = await fetch(`${API_URL}/api/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    });
    const data = await res.json();
    if (res.ok) {
      setBmi(data.bmi);
      setMessage('Welcome back!');
    } else {
      setMessage(data.error);
    }
  };

  return (
    <div style={{ padding: '2rem', fontFamily: 'sans-serif', maxWidth: '400px' }}>
      <h2>BMI Tracker</h2>
      <input placeholder="Username" onChange={(e) => setUsername(e.target.value)} /><br/><br/>
      <input type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} /><br/><br/>
      
      <hr />
      <h4>New User? Calculate & Save:</h4>
      <input type="number" placeholder="Height (cm)" onChange={(e) => setHeight(e.target.value)} /><br/><br/>
      <input type="number" placeholder="Weight (kg)" onChange={(e) => setWeight(e.target.value)} /><br/><br/>
      <button onClick={handleSave}>Calculate & Save BMI</button>

      <hr />
      <h4>Returning User?</h4>
      <button onClick={handleLogin}>Sign In & Get BMI</button>

      {message && <p><strong>{message}</strong></p>}
      {bmi && <h3>Your BMI is: {bmi}</h3>}
    </div>
  );
}

export default App;
