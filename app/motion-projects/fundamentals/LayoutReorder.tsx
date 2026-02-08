import * as motion from "motion/react-client";
import { useEffect, useState } from "react";

export default function LayoutReorder() {
  const [arr, setArr] = useState([
    "#eb7242ff",
    "#8bda45ff",
    "#6444e7ff",
    "#82f1f0ff",
    "rgba(255, 11, 117, 1)",
    "rgba(255, 255, 11, 1)",
    "rgba(103, 97, 74, 1)",
    "rgba(13, 63, 110, 1)",
    "rgba(11, 96, 53, 1)",
  ]);
  useEffect(() => {
    function reorder() {
      const x = arr.sort(() => Math.random() - 0.5);
      setArr([...x]);
    }
    const int = setInterval(reorder, 2000);
    return () => clearInterval(int);
  }, []);
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr 1fr",
        gap: "10px",
        padding: "20px",
      }}
    >
      {arr.map((item) => (
        <motion.div
          layout
          key={item}
          transition={{ duration: 0.7, ease: "easeInOut" }}
          style={{
            width: "120px",
            order: Math.floor(Math.random() * 10) % 4,
            height: "120px",
            backgroundColor: item,
            borderRadius: "30px",
          }}
        ></motion.div>
      ))}
    </div>
  );
}
