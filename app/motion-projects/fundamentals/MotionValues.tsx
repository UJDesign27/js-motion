import {
    useMotionValue,
    useTransform,
    useVelocity
} from "motion/react";
import * as motion from "motion/react-client";

export default function MotionValues() {
  const x = useMotionValue(0);
  const boxVelo = useVelocity(x);
  const clr = useTransform(boxVelo, [-100, 100], ["#f336ab", "#3cda44ff"]);
  return (
    <motion.div
      initial={{ x: 0 }}
      animate={{ x: [-100, 100] }}
      transition={{
        backgroundColor: {
          repeat: 1,
        },
        repeat: Infinity,
        repeatType: "reverse",
        duration: 1,
        ease: "easeInOut",
      }}
      style={{
        x: x,
        backgroundColor: clr,
        width: "200px",
        height: "200px",
        borderRadius: "20px",
      }}
    ></motion.div>
  );
}
