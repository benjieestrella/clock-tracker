import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [currentTime, setCurrentTime] = useState(new Date());

  const [clockInTime, setClockInTime] = useState(null);
  const [expectedOutTime, setExpectedOutTime] = useState(null);
  const [remainingTime, setRemainingTime] = useState("");
  const [isOvertime, setIsOvertime] = useState(false);

  // Live Clock
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  

  // Remaining Work Time
  useEffect(() => {
    if (!expectedOutTime) return;

    const timer = setInterval(() => {
      const now = new Date();

      const diff =
        expectedOutTime.getTime() - now.getTime();

     if (diff <= 0) {
        setIsOvertime(true);

        const overtime = Math.abs(diff);

        const hours = Math.floor(
          overtime / (1000 * 60 * 60)
        );

        const minutes = Math.floor(
          (overtime % (1000 * 60 * 60)) /
            (1000 * 60)
        );

        const seconds = Math.floor(
          (overtime % (1000 * 60)) / 1000
        );

        setRemainingTime(
          `Overtime ${hours}h ${minutes}m ${seconds}s`
        );

        return;
      }
      setIsOvertime(false);

      const hours = Math.floor(
        diff / (1000 * 60 * 60)
      );

      const minutes = Math.floor(
        (diff % (1000 * 60 * 60)) /
          (1000 * 60)
      );

      const seconds = Math.floor(
        (diff % (1000 * 60)) / 1000
      );

      setRemainingTime(
        `${hours}h ${minutes}m ${seconds}s`
      );
    }, 1000);

    return () => clearInterval(timer);
  }, [expectedOutTime]);

  const handleClockIn = () => {
    const now = new Date();

    const outTime = new Date(now);
    //outTime.setHours(outTime.getHours() + 9);
    outTime.setSeconds(outTime.getSeconds() + 15); //test
    setClockInTime(now);
    setExpectedOutTime(outTime);
  };

  return (
    <div className="container">
      <h1>Clock Tracker</h1>

      <AnalogClock time={currentTime} />

      <h2>
        {currentTime.toLocaleTimeString("en-PH", {
          timeZone: "Asia/Manila",
        })}
      </h2>

      {!clockInTime ? (
        <div className="status-card">
          <h3>Ready to start your shift?</h3>

          <p>
            Work Hours: <strong>8 hrs</strong>
          </p>

          <p>
            Lunch Break: <strong>1 hr</strong>
          </p>

          <button onClick={handleClockIn}>
            🟢 Clock In Now
          </button>
        </div>
      ) : (
        <>
          <h3>You are clocked in ✅</h3>

          <p>
            <strong>Time In:</strong>{" "}
            {clockInTime.toLocaleTimeString()}
          </p>

          <div className="clockout-card">
            <div className="clockout-label">
              Expected Clock Out
            </div>

            <div className="clockout-time">
              {expectedOutTime.toLocaleTimeString()}
            </div>
          </div>

          <div className={`remaining-card ${isOvertime ? "overtime" : ""}`}>
            <div className="remaining-label">
              Remaining Work Time
            </div>

            <div className="remaining-time">
              {isOvertime ? (
                <>
                  🎉 Time to clock out!
                  <br />
                  🔴 {remainingTime}
                </>
              ) : (
                <>⏳ {remainingTime}</>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

function AnalogClock({ time }) {
  const sec = time.getSeconds();
  const min = time.getMinutes();
  const hr = time.getHours();

  const secondDeg = sec * 6;
  const minuteDeg = min * 6;
  const hourDeg = hr * 30 + min * 0.5;

  const numbers = Array.from(
    { length: 12 },
    (_, i) => i + 1
  );

  return (
    <div className="clock">
      {numbers.map((num) => {
        const angle =
          ((num - 3) * 30 * Math.PI) / 180;

let radius = 112;

if ([12, 3, 6, 9].includes(num))
  radius = 125;

if ([1, 2, 4, 5, 7, 8, 10, 11].includes(num))
  radius = 122;


    const x = 162 + radius * Math.cos(angle);
    const y = 160 + radius * Math.sin(angle);

        return (
          <span
            key={num}
            className="clock-number"
            style={{
              left: `${x}px`,
              top: `${y}px`,
            }}
          >
            {num}
          </span>
        );
      })}

      {Array.from({ length: 60 }, (_, i) => {
          const rotation = i * 6;

            return (
              <div
                key={i}
                className={
                  i % 5 === 0
                    ? "clock-tick hour-tick"
                    : "clock-tick"
                }
                style={{
                  transform: `rotate(${rotation}deg)`
                }}
              />
            );
  })}

      <div
        className="hand hour"
        style={{
          transform: `rotate(${hourDeg}deg)`,
        }}
      />

      <div
        className="hand minute"
        style={{
          transform: `rotate(${minuteDeg}deg)`,
        }}
      />

      <div
        className="hand second"
        style={{
          transform: `rotate(${secondDeg}deg)`,
        }}
      />
      <div className="clock-brand">
        🇵🇭
      </div>
      <div className="center-dot"></div>
    </div>
  
    
  );
}

export default App;