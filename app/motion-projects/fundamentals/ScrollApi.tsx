import {
  motion,
  useScroll,
  useTransform
} from "motion/react";
import { useRef } from "react";

export default function ScrollApi() {
  const ref = useRef<HTMLDivElement>(null);
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollY, scrollYProgress } = useScroll({
    container: ref,
    target: targetRef,
    offset: ["start end", "end end", "start start", "end start"],
  });
  scrollY.on("change", () => {
    console.log("SCROLL => ", scrollYProgress.get());
  });
  return (
    <motion.div
      ref={ref}
      id="scroll-container"
      style={{
        height: "90vh",
        width: "400px",
        border: "2px solid blue",
        position: "relative",
        overflow: "auto",
      }}
    >
      <motion.div style={{ height: "400vh" }}></motion.div>
      <motion.div
        ref={targetRef}
        style={{
          position: "absolute",
          borderRadius: "30px",
          width: "150px",
          height: "150px",
          border: "2px solid white",
          backgroundColor: "blue",
          left: useTransform(
            scrollYProgress,
            [0, 0.2, 0.4, 0.6, 0.8, 1],
            [0, 220, 0, 220, 0, 220]
          ),
          opacity: useTransform(scrollYProgress, [0, 0.5, 1], [0, 1, 0]),
          // marginInline: "auto",
          // right: 0,
          top: "150vh",
        }}
      ></motion.div>
    </motion.div>
  );
}
