/* TODO:
    - 
*/

import { useEffect, useRef, useState } from "react";
import "./enterexit.css";

export default function EnterExit() {
  const [isShow, setIsShow] = useState(true);
  const animDur = useRef<number>(0);
  const boxRef = useRef<HTMLDivElement>(null);
  function handleEnter() {
    setIsShow(true);
  }
  function handleExit() {
    if (boxRef.current) {
      boxRef.current.classList.add("exit-anim");
      setTimeout(() => setIsShow(!isShow), animDur.current);
    }
  }
  useEffect(() => {
    const x = window
      .getComputedStyle(document.body)
      .getPropertyValue("--anim-dur");
    const dur = parseInt(x);
    animDur.current = dur;
  }, []);
  return (
    <div className="container">
      {isShow && (
        <div
          onAnimationEnd={(e) => e.currentTarget.classList.remove("enter-anim")}
          ref={boxRef}
          className={`box ${isShow ? "enter-anim " : null}`}
        ></div>
      )}
      <button className="toggle" onClick={isShow ? handleExit : handleEnter}>
        Toggle
      </button>
    </div>
  );
}
