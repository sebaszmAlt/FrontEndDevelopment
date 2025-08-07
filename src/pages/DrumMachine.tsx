import { useEffect, useState } from "react";
import "../styles/DrumMachineStyle.css";

import doSound from "../assets/audio/DO.mp3";
import reSound from "../assets/audio/RE.mp3";
import miSound from "../assets/audio/MI.mp3";
import faSound from "../assets/audio/FA.mp3";
import solSound from "../assets/audio/SOL.mp3";
import laSound from "../assets/audio/LA.mp3";
import siSound from "../assets/audio/SI.mp3";
import dooSound from "../assets/audio/DOO.mp3";
import reeSound from "../assets/audio/RE.mp3";

import oneSFX from "../assets/audio/one.mp3";
import twoSFX from "../assets/audio/two.mp3";
import threeSFX from "../assets/audio/three.mp3";
import fourSFX from "../assets/audio/four.mp3";
import fiveSFX from "../assets/audio/five.mp3";
import sixSFX from "../assets/audio/six.mp3";
import sevenSFX from "../assets/audio/seven.mp3";
import eightSFX from "../assets/audio/eight.mp3";
import nineSFX from "../assets/audio/nine.mp3";

const DrumMachine = () => {
  const [name, setName] = useState("");
  const [power, setPower] = useState(true);
  const [bankOn, setBankOn] = useState(false);
  const [volume, setVolume] = useState(0.5);

  const bankOne = [
    { key: "Q", name: "Do", src: doSound },
    { key: "W", name: "Re", src: reSound },
    { key: "E", name: "Mi", src: miSound },
    { key: "A", name: "Fa", src: faSound },
    { key: "S", name: "Sol", src: solSound },
    { key: "D", name: "La", src: laSound },
    { key: "Z", name: "Si", src: siSound },
    { key: "X", name: "Doo", src: dooSound },
    { key: "C", name: "Ree", src: reeSound },
  ];

  const bankTwo = [
    { key: "Q", name: "Run", src: oneSFX },
    { key: "W", name: "Slipped", src: twoSFX },
    { key: "E", name: "Brake", src: threeSFX },
    { key: "A", name: "Crash", src: fourSFX },
    { key: "S", name: "Bite", src: fiveSFX },
    { key: "D", name: "Bonk", src: sixSFX },
    { key: "Z", name: "!!!", src: sevenSFX },
    { key: "X", name: "Fly", src: eightSFX },
    { key: "C", name: "Fall", src: nineSFX },
  ];

  const activeBank = bankOn ? bankTwo : bankOne;

  useEffect(() => {
    if (!power) {
      setName("");
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      const key = event.key.toUpperCase();
      const audioElement = document.getElementById(key) as HTMLAudioElement;
      if (audioElement && power != false) {
        playSound(key);
      }
    };

    if (power) {
      document.addEventListener("keydown", handleKeyDown);
    }
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [power, bankOn, volume]);

  const playSound = (key: string) => {
    if (!power) {
      return;
    }
    const clip = activeBank.find((k) => k.key === key);
    if (!clip) return;

    const audio = document.getElementById(key) as HTMLAudioElement;
    if (audio) {
      audio.currentTime = 0;
      audio.volume = volume;
      audio.play();
      setName(clip.name);
    }
  };

  return (
    <div id="drum-machine">
      <div id="display">{name}</div>

      <div className="switch-container">
        <div className="switch-wrapper">
          <p>Power</p>
          <div
            className={`switch ${power ? "active" : ""}`}
            onClick={() => setPower((prev) => !prev)}
          >
            <span className="toggle" />
          </div>
        </div>

        <div className="switch-wrapper">
          <p>Bank</p>
          <div
            className={`switch ${bankOn ? "active" : ""}`}
            onClick={() => setBankOn((prev) => !prev)}
          >
            <span className="toggle" />
          </div>
        </div>
      </div>

      <div className="volume-slider">
        <p>Volume</p>
        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={volume}
          onChange={(e) => {
            const vol = Number(e.target.value);
            setVolume(vol);
            setName(`Volume: ${Math.round(vol * 100)}`);
          }}
          disabled={!power}
        />
      </div>

      <div className="pad-container">
        {activeBank.map(({ key, name, src }) => (
          <div
            key={key}
            id={name}
            className="drum-pad"
            onClick={() => playSound(key)}
          >
            {key}
            <audio className="clip" id={key} src={src} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default DrumMachine;
