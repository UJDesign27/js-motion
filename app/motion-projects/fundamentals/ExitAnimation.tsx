import { AnimatePresence } from "motion/react";
import * as motion from "motion/react-client";
import { useState } from "react";

export default function Exitanimation() {
  const [isHide, setIsHide] = useState(false);
  return (
    <>
      <AnimatePresence>
        {!isHide && (
          <motion.div
            whileHover={{ scale: 1.5, backgroundColor: "lightblue", y: -30 }}
            initial={{ opacity: 0, scale: 0.2, backgroundColor: "aquamarine" }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.1 }}
            style={{
              width: "100px",
              height: "100px",
              borderRadius: "20px",
            }}
          ></motion.div>
        )}
      </AnimatePresence>
      <motion.button
        style={{
          position: "absolute",
          bottom: "250px",
          paddingInline: "20px",
          backgroundColor: "aquamarine",
          paddingBlock: "6px",
          borderRadius: "4px",
          color: "black",
        }}
        onClick={() => setIsHide(!isHide)}
      >
        Toggle
      </motion.button>
    </>
  );
}
