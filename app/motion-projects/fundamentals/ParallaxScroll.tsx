import {
  easeInOut,
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { useEffect, useRef } from "react";

export default function ParallaxScroll() {
  const { scrollYProgress } = useScroll();
  const scrollYWithSpring = useSpring(scrollYProgress, {
    bounce: 0.4,
    stiffness: 900,
    damping: 40,
  });
  useEffect(() => {
    const html = document.querySelector("html");
    if (!html) return;
    html.style.scrollSnapType = "y mandatory";
  });
  return (
    <motion.div style={{ height: "fit-content", width: "400px" }}>
      {[1, 2, 3].map((item) => (
        <Item item={item} key={item} />
      ))}
      <motion.div
        style={{
          height: "6px",
          backgroundColor: "aquamarine",
          width: "100%",
          position: "fixed",
          borderRadius: "30px",
          bottom: "30px",
          left: 0,
          right: 0,
          scaleX: scrollYWithSpring,
          marginInline: "auto",
        }}
      ></motion.div>
    </motion.div>
  );
}

function Item({ item }: { item: number }) {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start end", "end start"],
  });
  return (
    <motion.section
      key={item}
      style={{
        position: "relative",
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        scrollSnapAlign: "start",
      }}
    >
      <div
        ref={targetRef}
        style={{
          width: "270px",
          aspectRatio: "10/16",
          overflow: "hidden",
          position: "absolute",
        }}
      >
        <motion.img
          src={`/image${item}.jpg`}
          style={{
            objectFit: "cover",
            width: "100%",
            height: "100%",
          }}
        />
      </div>
      <motion.h1
        initial={{ visibility: "hidden" }}
        animate={{ visibility: "visible" }}
        style={{
          color: "aquamarine",
          position: "absolute",
          y: useTransform(scrollYProgress, [0, 1], [500, -500], {
            ease: easeInOut,
          }),
          top: "calc(50% - 60px)",
          right: "-25px",
        }}
      >{`#00${item}`}</motion.h1>
    </motion.section>
  );
}
