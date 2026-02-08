import { animate } from "motion";
import { useMotionValue, useTransform } from "motion/react";
import * as motion from "motion/react-client";
import { useEffect } from "react";

export default function HtmlContent() {
  const count = useMotionValue(0);
  const num = useTransform(() => Math.round(count.get()));

  useEffect(() => {
    animate(0, 100, {
      onUpdate: (val) => count.set(val),
      duration: 5,
      ease: "easeInOut",
    });
  });

  return <motion.h1 style={{ color: "aquamarine" }}>{num}</motion.h1>;
}
