import { useMotionValue, useTransform } from "motion/react";
import * as motion from "motion/react-client";

export default function DragSlider() {
  const x = useMotionValue(0);
  const bgColor = useTransform(
    x,
    [-140, 0, 140],
    [
      "linear-gradient( #cc6555ff, #f31a1aff)",
      "linear-gradient( #6471e9ff, #132cd1ff)",
      "linear-gradient( #5bbe67ff, #1beb4fff)",
    ]
  );

  const color = useTransform(
    x,
    [-140, 0, 140],
    ["#f31a1aff", "#2c36a5ff", "#1beb4fff"]
  );

  const tickStrokeLen = useTransform(x, [0, 140], [0, 1]);
  const xStrokeLenA = useTransform(x, [0, -140], [0, 1]);
  const xStrokeLenB = useTransform(x, [0, -140], [0, 1]);
  const strokeOpacity = useTransform(x, [-6, 0, 6], [1, 0, 1]);
  return (
    <motion.div
      style={{
        width: "500px",
        height: "300px",
        background: bgColor,
        borderRadius: "20px",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <motion.div
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.5}
        dragTransition={{ bounceDamping: 25, bounceStiffness: 500 }}
        style={{
          width: "170px",
          x: x,
          height: "170px",
          borderRadius: "20px",
          backgroundColor: "white",
        }}
      >
        <motion.svg
          width={"100%"}
          height={"100%"}
          viewBox={"0 0 24 24"}
          style={{ position: "relative" }}
        >
          <motion.g style={{ stroke: color }} fill={"none"}>
            <motion.circle
              cx={"50%"}
              cy={"50%"}
              strokeWidth={"1px"}
              r={"8px"}
            ></motion.circle>
            <motion.path
              style={{
                pathLength: tickStrokeLen,
                strokeWidth: "1px",
                strokeLinecap: "round",
                opacity: useTransform(() =>
                  x.get() <= 0 ? 0 : strokeOpacity.get()
                ),
                strokeLinejoin: "round",
                scale: 0.6,
              }}
              d="M20 6 9 17l-5-5"
            ></motion.path>
            <motion.g
              style={{
                scale: 0.6,
                strokeLinecap: "round",
                opacity: useTransform(() =>
                  x.get() >= 0 ? 0 : strokeOpacity.get()
                ),
              }}
            >
              <motion.path d="M18 6 6 18" style={{ pathLength: xStrokeLenA }} />
              <motion.path d="m6 6 12 12" style={{ pathLength: xStrokeLenB }} />
            </motion.g>
          </motion.g>
        </motion.svg>
      </motion.div>
    </motion.div>
  );
}
