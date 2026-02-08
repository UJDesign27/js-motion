import { useTime, useTransform } from "motion/react";
import * as motion from "motion/react-client";

export default function UseTime() {
  const t = useTime();
  const rotate = useTransform(t, [0, 4000], [0, 360], { clamp: false });
  return (
    <div
      style={{
        width: "700px",
        height: "700px",
        border: "2px solid grey",
        display: "flex",
        justifyContent: "center",
        alignContent: "center",
        paddingInline: "20px",
        alignItems: "center",
        gap: "50px",
        flexWrap: "wrap",
      }}
    >
      <motion.div
        style={{
          rotateZ: rotate,
          width: "100px",
          height: "100px",
          borderRadius: "20px",
          backgroundColor: "aquamarine",
        }}
      ></motion.div>
      <motion.div
        style={{
          rotateZ: rotate,
          width: "100px",
          height: "100px",
          borderRadius: "20px",
          backgroundColor: "aquamarine",
        }}
      ></motion.div>
      <motion.div
        style={{
          rotateZ: useTransform(() => rotate.get() * 1.2),
          width: "100px",
          height: "100px",
          borderRadius: "20px",
          backgroundColor: "aquamarine",
        }}
      ></motion.div>
      <motion.div
        style={{
          rotateZ: useTransform(() => rotate.get() * 1.8),
          width: "100px",
          height: "100px",
          borderRadius: "20px",
          backgroundColor: "aquamarine",
        }}
      ></motion.div>
      <motion.div
        style={{
          rotateZ: useTransform(() => rotate.get() * 2.5),
          width: "100px",
          height: "100px",
          borderRadius: "20px",
          backgroundColor: "aquamarine",
        }}
      ></motion.div>
      <motion.div
        style={{
          rotateZ: useTransform(() => rotate.get() * 4),
          width: "100px",
          height: "100px",
          borderRadius: "20px",
          backgroundColor: "aquamarine",
        }}
      ></motion.div>
    </div>
  );
}
