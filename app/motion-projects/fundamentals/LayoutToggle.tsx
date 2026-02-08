import type { Transition } from "motion";
import * as motion from "motion/react-client";
import { useState } from "react";

export default function LayoutToggle() {
  const [isOn, setIsOn] = useState(false);
  return (
    <button
      style={{
        width: "200px",
        height: "80px",
        backgroundColor: "#7fffd420",
        cursor: "default",
        display: "flex",
        justifyContent: isOn ? "end" : "start",
        alignItems: "center",
        borderRadius: "88px",
        padding: "10px",
      }}
    >
      <motion.div
        onClick={() => setIsOn(!isOn)}
        layout
        transition={isOn ? bounce : spring}
        style={{
          aspectRatio: 1,
          cursor: "pointer",
          height: "100%",
          backgroundColor: "aquamarine",
          borderRadius: "50px",
        }}
      ></motion.div>
    </button>
  );
}

const bounce: Transition = {
  ease: easeOutBounce,
  duration: 1.2,
};

const spring: Transition = {
  type: "spring",
  stiffness: 700,
  damping: 30,
};

function easeOutBounce(x: number): number {
  const n1 = 7.5625;
  const d1 = 2.75;

  if (x < 1 / d1) {
    return n1 * x * x;
  } else if (x < 2 / d1) {
    return n1 * (x -= 1.5 / d1) * x + 0.75;
  } else if (x < 2.5 / d1) {
    return n1 * (x -= 2.25 / d1) * x + 0.9375;
  } else {
    return n1 * (x -= 2.625 / d1) * x + 0.984375;
  }
}
