import { motion, useScroll } from "motion/react";
import { useRef } from "react";

const colors = [
  "#ff0000",
  "#39da69ff",
  "#414fe7ff",
  "#cad52dff",
  "#80117eff",
  "#33dcceff",
  "#1a00deff",
  "#dc8833ff",
];

export default function ElementLinkScroll() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollXProgress } = useScroll({ container: containerRef });
  return (
    <motion.div
      ref={containerRef}
      style={{
        width: "500px",
        overflow: "scroll",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        position: "relative",
        gap: "40px",
      }}
    >
      {colors.map((item) => (
        <motion.div
          key={item}
          style={{
            height: "200px",
            backgroundColor: item,
            minWidth: "200px",
          }}
        ></motion.div>
      ))}
      <motion.svg
        width={"150px"}
        style={{ position: "fixed", left: 400, top: 150 }}
        height={"150px"}
        viewBox={"0 0 200 200"}
      >
        <motion.circle
          cx={"50%"}
          cy={"50%"}
          r={"40px"}
          style={{
            strokeWidth: "12px",
            pathLength: scrollXProgress,
            fill: "none",
            stroke: "#ffffff",
          }}
        ></motion.circle>
      </motion.svg>
    </motion.div>
  );
}
