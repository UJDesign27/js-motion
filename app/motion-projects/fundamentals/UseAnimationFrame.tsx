import { useAnimationFrame } from "motion/react";
import * as motion from "motion/react-client";
import { useRef, type CSSProperties } from "react";

const baseSize: CSSProperties = {
  width: "100%",
  height: "100%",
  position: "absolute",
  opacity: 0.4,
  left: 0,
  top: 0,
};

export default function UseAnimationFrame() {
  const ref = useRef<HTMLDivElement>(null);

  useAnimationFrame((t) => {
    if (!ref.current) return;
    const rotate = Math.sin(t / 1000) * 200;
    const y = (1 + Math.sin(t / 1000)) * -50;
    ref.current.style.transform = `translateY(${y}px) rotateX(${rotate}deg) rotateZ(${rotate}deg)`;
  });

  return (
    <motion.div
      ref={ref}
      style={{
        width: "200px",
        height: "200px",
        position: "relative",
        transformStyle: "preserve-3d",
      }}
    >
      <motion.div
        id="front"
        style={{ ...baseSize, backgroundColor: "lightblue", rotateY: 0 }}
      ></motion.div>
      <motion.div
        id="left"
        style={{
          ...baseSize,
          backgroundColor: "red",
          translateZ: -100,
          translateX: -100,
          rotateY: 90,
        }}
      ></motion.div>
      <motion.div
        id="left"
        style={{
          ...baseSize,
          backgroundColor: "green",
          translateZ: -100,
          translateX: 100,
          rotateY: 90,
        }}
      ></motion.div>
      <motion.div
        id="left"
        style={{
          ...baseSize,
          backgroundColor: "blue",
          translateZ: -200,
        }}
      ></motion.div>
      <motion.div
        id="left"
        style={{
          ...baseSize,
          backgroundColor: "chocolate",
          translateZ: -100,
          translateY: 100,
          rotateX: 90,
        }}
      ></motion.div>
      <motion.div
        id="left"
        style={{
          ...baseSize,
          backgroundColor: "cyan",
          translateZ: -100,
          translateY: -100,
          rotateX: 90,
        }}
      ></motion.div>
    </motion.div>
  );
}
