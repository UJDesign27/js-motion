import { animate, frame, mix, stagger, transform } from "motion";
import * as motion from "motion/react-client";
import { useEffect } from "react";

// delay
// animate (useAnimate)
// frame
// wrap
// mix
// stagger

export default function LowLevelApis() {
  useEffect(() => {
    const elem = document.querySelector<HTMLDivElement>("#stagger");
    if (!elem) return;
    const anim = animate(
      "#stagger div",
      { scale: [0.1, 1] },
      {
        repeat: Infinity,
        duration: 1,
        ease: "easeInOut",
        repeatType: "reverse",
        delay: stagger(0.1),
      }
    );
    animate(
      anim,
      { speed: [0.5, 2] },
      {
        duration: 5,
        repeat: Infinity,
        ease: "easeInOut",
        repeatType: "reverse",
      }
    );
    const mixColor = mix("#00ffff20", "#ff500020");
    frame.render(() => {
      const colVal = transform(anim.speed, [0, 2], [0, 1]);
      elem.style.backgroundColor = `${mixColor(colVal)}`;
    }, true);
  }, []);
  return (
    <motion.div
      id="stagger"
      style={{
        width: "80%",
        height: "fit-content",
        borderRadius: "20px",
        paddingBlock: "30px",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexWrap: "wrap",
        gap: "20px",
      }}
    >
      {[1, 2, 3, 4, 5].map((_, idx) => (
        <motion.div
          key={idx}
          style={{
            width: "100px",
            height: "100px",
            backgroundColor: "aquamarine",
            order: idx == 3 ? 3 : 1,
            borderRadius: "50px",
          }}
        ></motion.div>
      ))}
    </motion.div>
  );
}
