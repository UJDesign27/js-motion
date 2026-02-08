import * as motion from "motion/react-client";
import { useEffect, useRef } from "react";
import { frame, useSpring } from "motion/react";

export default function FollowPointer() {
  const ref = useRef<HTMLDivElement>(null);
  const x = useSpring(0, { damping: 3, stiffness: 50, restDelta: 0.001 });
  const y = useSpring(0, { damping: 3, stiffness: 50, restDelta: 0.001 });

  useEffect(() => {
    if (!ref.current) return;
    function handleMove(e: MouseEvent) {
      const mx = e.clientX;
      const my = e.clientY;
      const element = ref.current!;
      frame.read(() => {
        x.set(mx - element.offsetLeft - element.offsetWidth / 2);
        y.set(my - element.offsetTop - element.offsetHeight / 2);
      });
    }
    document.addEventListener("pointermove", handleMove);
    return () => window.removeEventListener("pointermove", handleMove);
  }, []);
  return (
    <motion.div
      ref={ref}
      style={{
        x,
        y,
        width: "120px",
        height: "120px",
        borderRadius: "100px",
        backgroundColor: "aquamarine",
      }}
    ></motion.div>
  );
}
