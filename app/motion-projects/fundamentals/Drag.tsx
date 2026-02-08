import { useDragControls } from "motion/react";
import * as motion from "motion/react-client";
import React, { useRef } from "react";

export default function Drag() {
  const ref = useRef(null);
  const dragControls = useDragControls();
  function dragStart(e: React.PointerEvent) {
    dragControls.start(e, { snapToCursor: false });
  }
  return (
    <div
      ref={ref}
      style={{
        width: "50%",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "50%",
        backgroundColor: "#d39a9a8b",
        borderRadius: "40px",
      }}
    >
      <motion.div
        initial={{ scale: 0.5 }}
        animate={{ scale: 1 }}
        onPointerDown={dragStart}
        style={{
          position: "absolute",
          bottom: "80px",
          left: "0px",
          right: "0px",
          marginInline: "auto",
          width: "40px",
          height: "40px",
          backgroundColor: "aquamarine",
          borderRadius: "20px",
        }}
      ></motion.div>
      <motion.div
        initial={{ scale: 0.5 }}
        animate={{ scale: 1 }}
        dragControls={dragControls}
        drag
        dragConstraints={ref}
        dragSnapToOrigin
        dragPropagation
        whileDrag={{ scale: 0.9 }}
        style={{
          width: "100px",
          height: "100px",
          position: "relative",
          backgroundColor: "palevioletred",
          borderRadius: "20px",
        }}
      >
        <motion.div
          drag="x"
          dragPropagation
          dragSnapToOrigin
          style={{
            width: "30px",
            position: "absolute",
            top: 0,
            bottom: 0,
            left: 0,
            borderRadius: "20px",
            right: 0,
            marginBlock: "auto",
            marginInline: "auto",
            height: "30px",
            backgroundColor: "lavender",
          }}
        >
          <motion.div
            drag="y"
            dragPropagation
            dragSnapToOrigin
            style={{
              width: "30px",
              position: "absolute",
              top: 0,
              bottom: 0,
              left: 0,
              borderRadius: "20px",
              right: 0,
              marginBlock: "auto",
              marginInline: "auto",
              height: "30px",
              backgroundColor: "lavender",
            }}
          ></motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
}
