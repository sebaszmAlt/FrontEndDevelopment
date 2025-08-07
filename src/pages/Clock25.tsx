import { useEffect, useState } from "react";
import "../styles/Clock25Styles.css";
import sixSFX from "../assets/audio/six.mp3";

const Clock25 = () => {
const [active, setActive] = useState(false);
const [breakk, setBreak] = useState(5);
const [seconds, setSeconds] = useState(0);
const [minutes, setMinutes] = useState(25);
const [breakTime, setBreakTime] = useState(false);
const [fixedTime, setFixedTime] = useState<[number, number]>([25, 5]);
const [beenPaused, setBeenPaused] = useState(false);


const changeTime = (increase: boolean) => {
  if (active) return;
  setMinutes((prevTime) => {
    const newTime = increase ? prevTime + 1 : prevTime - 1;
    return Math.min(60, Math.max(1, newTime));
  });
};

const changeBreak = (increase: boolean) => {
  if (active) return;
  setBreak((prevBreak) => {
    const newBreak = increase ? prevBreak + 1 : prevBreak - 1;
    return Math.min(60, Math.max(1, newBreak));
  });
};


useEffect(() => {
  if (active) return;
  setFixedTime([minutes, breakk]);
}, [minutes, breakk]);


const startCount = (val: boolean) => {
  if (val) {
    if (!beenPaused) {
      setSeconds(59);
      setMinutes((breakTime ? breakk : fixedTime[0]) - 1);
    }
    setActive(true);
    setBeenPaused(true);
  } else {
    setActive(false);
  }
};


const AlterTime = () => {
  const beep = document.getElementById("beep") as HTMLAudioElement | null;
  if (beep) {
    try {
      beep.play();
    } catch (e) {
      console.error("Audio failed to play:", e);
    }
  }

  setBreakTime((prev) => {
    const nextIsBreak = !prev;
    setMinutes(breakk - 1);
    setSeconds(59);
    return nextIsBreak;
  });
};



const reset = () => {
  const beep = document.getElementById("beep") as HTMLAudioElement | null;
  if (beep) {
    beep.pause();
    beep.currentTime = 0;
  }

  setActive(false);
  setBreakTime(false);
  setMinutes(25);
  setSeconds(0);
  setBreak(5);
  setFixedTime([25, 5]);
  setBeenPaused(false);
};

useEffect(() => {
  if (!active) return;

  const interval = setInterval(() => {
    setSeconds((prevSeconds) => {
      if (prevSeconds === 0) {
        return 59;
      }
      return prevSeconds - 1;
    });

    setMinutes((prevMinutes) => {
      if (seconds === 0) {
        if (prevMinutes === 0) {
          AlterTime();
          return 0;
        }
        return prevMinutes - 1;
      }
      return prevMinutes;
    });
  }, 1000);

  return () => clearInterval(interval);
}, [active, seconds]);


  return (
    <div id="pomodoro-clock">
      <h1>Pomodoro Clock</h1>

      <div className="length-controls">
        <div className="break-control">
          <h3 id="break-label">Break Length</h3>
          <div className="controls">
            <button onClick={() => changeBreak(false)} id="break-decrement">
              -
            </button>
            <span id="break-length">{fixedTime[1]}</span>
            <button onClick={() => changeBreak(true)} id="break-increment">
              +
            </button>
          </div>
        </div>

        <div className="session-control">
          <h3 id="session-label">Session Length</h3>
          <div className="controls">
            <button onClick={() => changeTime(false)} id="session-decrement">
              -
            </button>
            <span id="session-length">{fixedTime[0]}</span>
            <button onClick={() => changeTime(true)} id="session-increment">
              +
            </button>
          </div>
        </div>
      </div>

      <div className="timer">
        <h3 id="timer-label">{breakTime ? "Break" : "Session"}</h3>
        <h1 id="time-left">
          {minutes < 10 ? `0${minutes}` : minutes}:
          {seconds < 10 ? `0${seconds}` : seconds}
        </h1>
      </div>

      <div className="btns-container">
        <button id="start_stop" onClick={() => startCount(!active)}>
          {active ? "Stop" : "Start"}
        </button>

        <button id="reset" onClick={reset}>
          Reset
        </button>
      </div>

      <audio
        id="beep"
        preload="auto"
        src={sixSFX}
      ></audio>
    </div>
  );
};

export default Clock25;
