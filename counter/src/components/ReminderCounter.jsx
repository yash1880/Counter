import React, { useState, useEffect } from 'react';
import './ReminderCounter.css';

const ReminderCounter = () => {
  const [seconds, setSeconds] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [direction, setDirection] = useState('up');

  useEffect(() => {
    let interval = null;

    if (isActive) {
      interval = setInterval(() => {
        setSeconds((prev) => {

          const currentVal = Number(prev) || 0;

          if (direction === 'down') {
            if (currentVal <= 0) {
              clearInterval(interval);
              setIsActive(false);
              alert("Time over!.. Click on Reset button");
              return 0;
            }
            return currentVal - 1;
          } else {
            const nextVal = currentVal + 1;
            if (nextVal > 10) {
              clearInterval(interval);
              setIsActive(false);
              alert("You have reached the limit!");
              return currentVal;
            }
            return nextVal;
          }
        });
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [isActive, direction]);


  const handleInputChange = (e) => {
    const val = e.target.value;

    setSeconds(val === '' ? '' : Math.max(0, parseInt(val) || 0));
  };

  const handleStart = (mode) => {
    if (mode === 'down' && (Number(seconds) || 0) <= 0) {
      alert("Please Enter the input seconds before starting!");
      return;
    }
    setDirection(mode);
    setIsActive(true);
  };

  const resetCounter = () => {
    setIsActive(false);
    setSeconds(0);
  };

  return (
    <div className="container">
      <div className="status-text" style={{ color: direction === 'up' ? '#3b82f6' : '#ef4444', fontSize: '35px', fontWeight: 'bold' }}>
        {isActive ? `Mode: ${direction === 'up' ? 'Increasing' : 'Decreasing'}` : "Counter"}
      </div>

      <div className="display">
        {String(Number(seconds) || 0).padStart('0')}
      </div>

      <div className="input-container">
        <div className="input-group">
          <label>SECONDS</label>
          <input
            className="input-field"
            type="number"
            value={seconds === 0 ? '' : seconds}
            placeholder="0"
            onChange={handleInputChange}
            disabled={isActive}
          />
        </div>
      </div>

      <div className="button-group">
        {!isActive ? (
          <>
            <button className="btn btn-decrease" onClick={() => handleStart('down')}>
              Decrease
            </button>
            <button className="btn btn-increase" onClick={() => handleStart('up')}>
              Increase
            </button>
          </>
        ) : (
          <button className="btn btn-stop" onClick={() => setIsActive(false)}>
            Stop
          </button>
        )}
        <button className="btn btn-reset" onClick={resetCounter}>
          Reset
        </button>
      </div>
    </div>
  );
};

export default ReminderCounter;