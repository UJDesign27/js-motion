import { ArrowLeft, ArrowRight } from "lucide-react";
import { AnimatePresence, usePresenceData, wrap } from "motion/react";
import * as motion from "motion/react-client";
import { useState, type RefObject } from "react";

export default function SingleCarousel() {
  const arr = [
    "#eb7242ff",
    "#8bda45ff",
    "#6444e7ff",
    "#82f1f0ff",
    "rgba(255, 11, 117, 1)",
    "rgba(255, 255, 11, 1)",
    "rgba(103, 97, 74, 1)",
    "rgba(13, 63, 110, 1)",
    "rgba(11, 96, 53, 1)",
  ];
  const [selectedSlide, setSelectedSlide] = useState(0);
  const [direction, setDirection] = useState(1);

  function handleClick(direction: number) {
    const nextItem = wrap(0, arr.length - 1, selectedSlide + direction);
    setSelectedSlide(nextItem);
    setDirection(direction);
  }

  return (
    <div
      style={{
        display: "flex",
        gap: "15px",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <motion.button
        whileHover={{ scale: 0.9 }}
        onClick={() => handleClick(-1)}
        style={{
          backgroundColor: "aquamarine",
          display: "flex",
          justifyContent: "center",
          cursor: "pointer",
          padding: 5,
          zIndex: "20",
          alignContent: "center",
          borderRadius: "30px",
        }}
      >
        <ArrowLeft size={25} color="black" />
      </motion.button>
      <AnimatePresence mode="popLayout" initial={false} custom={direction}>
        <Slide key={selectedSlide} color={arr[selectedSlide]} />
      </AnimatePresence>
      <motion.button
        onClick={() => handleClick(1)}
        whileHover={{ scale: 0.9 }}
        style={{
          backgroundColor: "aquamarine",
          display: "flex",
          justifyContent: "center",
          cursor: "pointer",
          zIndex: "20",
          padding: 5,
          alignContent: "center",
          borderRadius: "30px",
        }}
      >
        <ArrowRight size={25} color="black" />
      </motion.button>
    </div>
  );
}

function Slide({
  ref,
  color,
}: {
  ref?: RefObject<HTMLDivElement>;
  color: string;
}) {
  const direction = usePresenceData();
  return (
    <motion.div
      ref={ref}
      key={color}
      initial={{ opacity: 0, x: direction * 50 }}
      animate={{
        opacity: 1,
        x: 0,
        transition: {
          delay: 0.2,
          type: "spring",
          visualDuration: 0.3,
          bounce: 0.4,
        },
      }}
      exit={{ opacity: 0, x: direction * -50, zIndex: "-10000" }}
      style={{
        width: "150px",
        height: "150px",
        borderRadius: "20px",
        backgroundColor: color,
      }}
    ></motion.div>
  );
}
