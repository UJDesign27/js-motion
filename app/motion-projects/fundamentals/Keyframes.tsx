import * as motion from "motion/react-client";

export default function KeyFrames() {
  return (

      <motion.div
        initial={{
          borderRadius: "5px",
          rotateZ: 0,
          originX: 0.0,
          originY: 0.0,
        }}
        animate={{
          borderRadius: [null, "15px", "20px", "100px", "85px", "5px"],
          rotateZ: [0, 90, 120, 180, 250, 360],
        }}
        transition={{
          repeat: Infinity,
          duration: 2.5,
          ease: [
            "linear",
            "easeOut",
            "easeOut",
            "easeOut",
            "easeInOut",
            "anticipate",
          ],
          times: [0, 0.2, 0.4, 0.7, 0.8, 1],
        }}
        style={{
          backgroundColor: "aquamarine",
          width: "150px",
          height: "150px",
          borderRadius: "30px",
        }}
      ></motion.div>
  );
}
