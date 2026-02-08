import { type Transition, type Variants } from "motion";
import * as motion from "motion/react-client";
import type { CSSProperties } from "react";

const variants: Variants = {
  start: {
    scale: 0.1,
  },
  end: {
    scale: 0.9,
  },
};

const baseStyle: CSSProperties = {
  width: "150px",
  height: "150px",
  borderRadius: "25px",
  backgroundColor: "aquamarine",
};

const baseLabelStyle: CSSProperties = {
  position: "absolute",
  color: "black",
  zIndex: 50,
  bottom: 0,
  top: 0,
  left: 0,
  width: "fit-content",
  height: "fit-content",
  right: 0,
  marginBlock: "auto",
  marginInline: "auto",
};

const baseTransition: Transition = {
  duration: 1,
  repeat: Infinity,
  repeatDelay: 0.5,
};

export default function TransitionExplorations() {
  return (
    <motion.div
      initial="start"
      animate={["start", "end"]}
      style={{
        display: "flex",
        justifyContent: "center",
        padding: "40px",
        minHeight: "80vh",
        width: "85vw",
        backgroundColor: "#ffffff10",
        borderRadius: "50px",
        alignItems: "center",
        justifyItems: "start",
        flexWrap: "wrap",
        gap: "65px",
      }}
    >
      <motion.div
        variants={variants}
        style={baseStyle}
        transition={{ ...baseTransition, ease: "easeIn" }}
      >
        <h4 style={baseLabelStyle}>EaseIn</h4>
      </motion.div>
      <motion.div
        variants={variants}
        style={baseStyle}
        transition={{ ...baseTransition, ease: "easeInOut" }}
      >
        <h4 style={baseLabelStyle}>EaseInOut</h4>
      </motion.div>
      <motion.div
        variants={variants}
        style={baseStyle}
        transition={{ ...baseTransition, ease: "easeOut" }}
      >
        <h4 style={baseLabelStyle}>EaseOut</h4>
      </motion.div>
      <motion.div
        variants={variants}
        style={baseStyle}
        transition={{ ...baseTransition, ease: "backIn" }}
      >
        <h4 style={baseLabelStyle}>BackIn</h4>
      </motion.div>
      <motion.div
        variants={variants}
        style={baseStyle}
        transition={{ ...baseTransition, ease: "backOut" }}
      >
        <h4 style={baseLabelStyle}>BackOut</h4>
      </motion.div>
      <motion.div
        variants={variants}
        style={baseStyle}
        transition={{ ...baseTransition, ease: "backInOut" }}
      >
        <h4 style={baseLabelStyle}>BackInOut</h4>
      </motion.div>
      <motion.div
        variants={variants}
        style={baseStyle}
        transition={{ ...baseTransition, ease: "circIn" }}
      >
        <h4 style={baseLabelStyle}>CircIn</h4>
      </motion.div>
      <motion.div
        variants={variants}
        style={baseStyle}
        transition={{ ...baseTransition, ease: "circInOut" }}
      >
        <h4 style={baseLabelStyle}>CircInOut</h4>
      </motion.div>
      <motion.div
        variants={variants}
        style={baseStyle}
        transition={{ ...baseTransition, ease: "circOut" }}
      >
        <h4 style={baseLabelStyle}>CircOut</h4>
      </motion.div>
      <motion.div
        variants={variants}
        style={baseStyle}
        transition={{ ...baseTransition, ease: "anticipate" }}
      >
        <h4 style={baseLabelStyle}>Anticipate</h4>
      </motion.div>
      <motion.div
        variants={variants}
        style={baseStyle}
        transition={{ ...baseTransition, ease: "linear" }}
      >
        <h4 style={baseLabelStyle}>Linear</h4>
      </motion.div>
      <motion.div
        variants={variants}
        style={baseStyle}
        transition={{ ...baseTransition, ease: [0.7, 0, 0.84, 0] }}
      >
        <h4 style={baseLabelStyle}>Cubic Bezier 1</h4>
      </motion.div>
      <motion.div
        variants={variants}
        style={baseStyle}
        transition={{ ...baseTransition, ease: [0.16, 1, 0.3, 1.5] }}
      >
        <h4 style={baseLabelStyle}>Cubic Bezier 2</h4>
      </motion.div>
      <motion.div
        variants={variants}
        style={baseStyle}
        transition={{ ...baseTransition, type: "spring", bounce: 0.8 }}
      >
        <h4 style={baseLabelStyle}>Spring</h4>
      </motion.div>
    </motion.div>
  );
}
