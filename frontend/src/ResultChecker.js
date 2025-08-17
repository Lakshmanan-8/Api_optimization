import React, { useState } from 'react';

function ResultChecker() {
  const [roll, setRoll] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const fetchResult = async () => {
    setError('');
    setResult(null);

    if (!roll) {
      setError('Please enter a roll number');
      return;
    }

    try {
      //const res = await fetch(`http://localhost:2225/portal/result${roll}`);
      const res = await fetch(`http://localhost:2225/portal/result?roll=${roll}`);

      if (!res.ok) {
        const errorData = await res.json();
        setError(errorData.error || 'Error fetching result');
        return;
      }
      const data = await res.json();
      setResult(data);
    } catch (err) {
      setError('Network error');
    }
  };

  return (
    <div style={{ maxWidth: 400, margin: 'auto', padding: 20 }}>
      <h2>Check Result</h2>
      <input
        type="text"
        placeholder="Enter Roll Number"
        value={roll}
        onChange={e => setRoll(e.target.value)}
        style={{ width: '100%', padding: 8, marginBottom: 10 }}
      />
      <button onClick={fetchResult} style={{ padding: 10, width: '100%' }}>
        Get Result
      </button>

      {error && <p style={{ color: 'red' }}>{error}</p>}

      {result && (
        <div style={{ marginTop: 20, border: '1px solid #ccc', padding: 10 }}>
          <h3>{result.name} (Roll: {result.RollNumber})</h3>
          <p>Math: {result.Marks.Math}</p>
          <p>Science: {result.Marks.Science}</p>
          <p>English: {result.Marks.English}</p>
        </div>
      )}
    </div>
  );
}

export default ResultChecker;
