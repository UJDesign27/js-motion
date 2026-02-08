import type { Variants } from "motion";
import * as motion from "motion/react-client";
import { useState } from "react";

const boxVariants: Variants = {
  left: {
    x: "-100%",
    rotateZ: -180,
  },
  right: {
    x: "100%",
    rotateZ: 180,
  },
};

export default function CssSpring() {
  const [isToggle, setIsToggle] = useState(false);
  return (
    <>
      <motion.div
        initial={false}
        variants={boxVariants}
        animate={isToggle ? "left" : "right"}
        transition={{
          type: "spring",
          bounce: 0.8,
          visualDuration: 0.5,
        }}
        style={{
          width: "120px",
          height: "120px",
          backgroundColor: "aquamarine",
          borderRadius: "15px",
        }}
      ></motion.div>
      <motion.button
        onClick={() => setIsToggle(!isToggle)}
        style={{
          paddingInline: "20px",
          border: "none",
          color: "black",
          backgroundColor: "aquamarine",
          paddingBlock: "10px",
        }}
      >
        Toggle Position
      </motion.button>
    </>
  );
}
