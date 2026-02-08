import * as motion from "motion/react-client";
import { useState } from "react";

export default function VariantPropagation() {
  const [isOn, setIsOn] = useState(false);

  return (
    <motion.div
      id="0"
      initial={false}
      animate={isOn ? "visible" : "hidden"}
      transition={{ repeat: Infinity, repeatType: "reverse", duration: 5 }}
      style={{
        width: "100%",
        position: "relative",
        height: "100vh",
        border: "2px solid white",
        padding: "50px",
      }}
    >
      <motion.button
        onClick={() => setIsOn(!isOn)}
        initial={false}
        variants={{
          hidden: {
            backgroundColor: "aquamarine",
            color: "black",
          },
          visible: { backgroundColor: "darkblue", color: "white" },
        }}
        transition={{ duration: 3, ease: "easeInOut" }}
        style={{
          paddingInline: "20px",
          paddingBlock: "6px",
          bottom: 180,
          marginInline: "auto",
          left: 0,
          right: 0,
          width: "fit-content",
          cursor: "pointer",
          zIndex: 20,
          position: "absolute",
          borderRadius: "12px",
        }}
      >
        Toggle
      </motion.button>
      <motion.div
        id="1"
        variants={{
          visible: {
            opacity: 1,
            transition: {
              when: "beforeChildren",
              delayChildren: 0.5,
            },
          },
          hidden: {
            opacity: 0,
            transition: {
              when: "afterChildren",
              delayChildren: 0.5,
            },
          },
        }}
        style={{
          width: "100%",
          height: "100%",
          backgroundColor: "#3e4be36c",
          borderRadius: "40px",
          padding: "50px",
        }}
      >
        <motion.div
          id="2"
          variants={{
            visible: {
              opacity: 1,
              transition: {
                when: "beforeChildren",
                delayChildren: 1.5,
              },
            },
            hidden: {
              opacity: 0,
              transition: {
                when: "afterChildren",
                delayChildren: 1.5,
              },
            },
          }}
          style={{
            width: "100%",
            height: "100%",
            backgroundColor: "#3ee37d6c",
            borderRadius: "40px",
            padding: "50px",
          }}
        >
          <motion.div
            id="3"
            variants={{
              visible: {
                opacity: 1,
              },
              hidden: {
                opacity: 0,
              },
            }}
            style={{
              width: "100%",
              height: "100%",
              backgroundColor: "#e3c53e6c",
              borderRadius: "40px",
              padding: "50px",
            }}
          ></motion.div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
