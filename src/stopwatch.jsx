import React, { useState, useRef } from "react";

function Stopwatch() {
  const [time, setTime] = useState(0); // milliseconds
  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef(null);

  const start = () => {
    if (!isRunning) {
      setIsRunning(true);
      intervalRef.current = setInterval(() => {
        setTime(prev => prev + 10); 
      }, 10);
    }
  };

  const pause = () => {
    setIsRunning(false);
    clearInterval(intervalRef.current);
  };

  const reset = () => {
    setIsRunning(false);
    clearInterval(intervalRef.current);
    setTime(0);
  };

  const formatTime = (time) => {
    const minutes = Math.floor(time / 60000);
    const seconds = Math.floor((time % 60000) / 1000);
    const milliseconds = Math.floor((time % 1000) / 10);

    return (
      String(minutes).padStart(2, "0") + ":" +
      String(seconds).padStart(2, "0") + ":" +
      String(milliseconds).padStart(2, "0")
    );
  };

  return (
    <div style={styles.container}>
      <h1>Stopwatch</h1>

      <h2>{formatTime(time)}</h2>

      <div>
        <button onClick={start} style={styles.btn}>Start</button>
        <button onClick={pause} style={styles.btn}>Pause</button>
        <button onClick={reset} style={styles.btn}>Reset</button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    marginTop: "100px",
    fontFamily: "Arial"
  },
  btn: {
    margin: "10px",
    padding: "10px 20px",
    fontSize: "16px",
    cursor: "pointer"
  }
};

export default Stopwatch;